import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import * as jose from "jose";
import {connectDB} from "@/lib/db/connect";
import { cookies } from "next/headers";
import Admin from "@/app/models/Admin";
// import { checkRateLimit, clearRateLimit, clientIp, hitRateLimit, tooManyRequests } from "@/app/lib/rate-limit";

// const LOGIN_USER_LIMIT = 8;
// const LOGIN_IP_LIMIT = 20;
// const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  try {
    await connectDB();

    const cookieStore = await cookies();

    const { username, password } = await request.json();

    // TEMPORARILY DISABLED: login rate limit. To restore, uncomment the lines marked
    // with "// " below (import, constants, check, failed(), clearRateLimit) and use failed() again.
    // Wrong passwords are counted per username + IP (5 per 15 minutes) and per IP
    // (20 per 15 minutes). The real admin on another network is never locked out.
    // const ip = clientIp(request);
    // const userKey = `login:${ip}:${String(username ?? "").trim().toLowerCase().slice(0, 100)}`;
    // const ipKey = `login:${ip}`;
    // const [userLimit, ipLimit] = await Promise.all([
      // checkRateLimit(userKey, LOGIN_USER_LIMIT),
      // checkRateLimit(ipKey, LOGIN_IP_LIMIT),
    // ]);
    // const blocked = !userLimit.allowed ? userLimit : !ipLimit.allowed ? ipLimit : null;
    // if (blocked) {
      // return tooManyRequests(
        // (wait) => `Too many failed login attempts. Please try again in ${wait}.`,
        // blocked.retryAfterSeconds,
        // { success: false },
      // );
    // }

    // const failed = async () => {
      // await Promise.all([
        // hitRateLimit(userKey, LOGIN_USER_LIMIT, LOGIN_WINDOW_MS),
        // hitRateLimit(ipKey, LOGIN_IP_LIMIT, LOGIN_WINDOW_MS),
      // ]);
      // return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
    // };

    // Find admin user
    const admin = await Admin.findOne({ username });

    if (!admin) {
      // return failed();
      return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      // return failed();
      return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
    }

    // await clearRateLimit(userKey);

    // Create JWT token
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = await new jose.SignJWT({ userId: admin._id })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("24h")
      .sign(secret);

    //set the token in the cookie
    cookieStore.set("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60, // 1 day
    });

    return NextResponse.json({ success: true, data: "" }, { status: 200 });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
