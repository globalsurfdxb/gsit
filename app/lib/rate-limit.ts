import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import RateLimit from "@/app/models/RateLimit";

export type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

const ALLOWED: RateLimitResult = { allowed: true, retryAfterSeconds: 0 };

/**
 * The visitor's IP address. On Vercel, x-forwarded-for is set by Vercel itself,
 * so visitors cannot fake it.
 */
export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (forwarded || request.headers.get("x-real-ip") || "unknown").slice(0, 64);
}

function secondsUntil(date: Date) {
  return Math.max(Math.ceil((date.getTime() - Date.now()) / 1000), 1);
}

async function increment(key: string, windowMs: number) {
  const now = new Date();
  // A single atomic update: count up inside the current window, or start a new
  // window once the old one has ended.
  return RateLimit.collection.findOneAndUpdate(
    { key },
    [{
      $set: {
        key,
        count: { $cond: [{ $gt: ["$resetAt", now] }, { $add: ["$count", 1] }, 1] },
        resetAt: { $cond: [{ $gt: ["$resetAt", now] }, "$resetAt", new Date(now.getTime() + windowMs)] },
      },
    }],
    { upsert: true, returnDocument: "after" },
  );
}

/**
 * Counts one attempt for `key` and says whether it is within `limit` attempts
 * per `windowMs`. If the database is unavailable the request is allowed, so a
 * limiter problem never stops real visitors.
 */
export async function hitRateLimit(key: string, limit: number, windowMs: number): Promise<RateLimitResult> {
  try {
    await connectDB();
    let doc;
    try {
      doc = await increment(key, windowMs);
    } catch (error) {
      // Two first requests at the same moment can both try to create the counter.
      if ((error as { code?: number })?.code !== 11000) throw error;
      doc = await increment(key, windowMs);
    }
    if (!doc || doc.count <= limit) return ALLOWED;
    return { allowed: false, retryAfterSeconds: secondsUntil(doc.resetAt) };
  } catch (error) {
    console.error("Rate limit check failed", error);
    return ALLOWED;
  }
}

/** Says whether `key` has already used up `limit` attempts, without counting a new one. */
export async function checkRateLimit(key: string, limit: number): Promise<RateLimitResult> {
  try {
    await connectDB();
    const doc = await RateLimit.findOne({ key }).lean();
    if (!doc || doc.count < limit || doc.resetAt.getTime() <= Date.now()) return ALLOWED;
    return { allowed: false, retryAfterSeconds: secondsUntil(doc.resetAt) };
  } catch (error) {
    console.error("Rate limit check failed", error);
    return ALLOWED;
  }
}

export async function clearRateLimit(key: string) {
  try {
    await connectDB();
    await RateLimit.deleteOne({ key });
  } catch (error) {
    console.error("Rate limit reset failed", error);
  }
}

function waitText(seconds: number) {
  const minutes = Math.ceil(seconds / 60);
  return minutes <= 1 ? "a minute" : `${minutes} minutes`;
}

/** A 429 response whose message tells the person how long to wait. */
export function tooManyRequests(message: (wait: string) => string, retryAfterSeconds: number, extra?: object) {
  return NextResponse.json(
    { ...extra, message: message(waitText(retryAfterSeconds)) },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
  );
}
