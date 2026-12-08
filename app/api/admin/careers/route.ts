import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { connectDB } from "@/lib/db/connect";
import Career, { CAREER_STATUSES } from "@/app/models/Career";
import { isDuplicateKey, parseCareer } from "./shared";

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function GET(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 10, 1), 100);
    const search = searchParams.get("search")?.trim() ?? "";
    const status = searchParams.get("status") ?? "";

    const filter: Record<string, unknown> = {};
    if (CAREER_STATUSES.includes(status as (typeof CAREER_STATUSES)[number])) filter.status = status;
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: regex }, { location: regex }, { jobType: regex }];
    }

    const [data, total] = await Promise.all([
      Career.find(filter)
        .select("title slug jobType location status order updatedAt createdAt")
        .sort({ order: 1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Career.countDocuments(filter),
    ]);

    return NextResponse.json({
      data,
      total,
      totalPages: Math.max(Math.ceil(total / limit), 1),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to fetch careers" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const parsed = parseCareer(await req.json());
    if (typeof parsed === "string") return NextResponse.json({ message: parsed }, { status: 400 });

    await connectDB();
    const doc = await Career.create(parsed);
    return NextResponse.json({ message: "Job created", data: doc });
  } catch (error) {
    if (isDuplicateKey(error)) {
      return NextResponse.json({ message: "A job with this slug already exists" }, { status: 409 });
    }
    console.error(error);
    return NextResponse.json({ message: "Failed to create job" }, { status: 500 });
  }
}
