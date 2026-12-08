import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { connectDB } from "@/lib/db/connect";
import Career, { CAREER_STATUSES } from "@/app/models/Career";
import { isDuplicateKey, parseCareer } from "../shared";

type Context = { params: Promise<{ id: string }> };

const notFound = () => NextResponse.json({ message: "Job not found" }, { status: 404 });

export async function GET(req: NextRequest, { params }: Context) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    await connectDB();
    const doc = await Career.findById(id);
    if (!doc) return notFound();
    return NextResponse.json({ data: doc });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to fetch job" }, { status: 500 });
  }
}

/**
 * Full update when the body has a title; a body with only `status` just changes the
 * status (used by the list page's publish / unpublish action).
 */
export async function PATCH(req: NextRequest, { params }: Context) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    const body = await req.json();
    await connectDB();

    const statusOnly = body && typeof body === "object" && "status" in body && !("title" in body);
    if (statusOnly) {
      if (!CAREER_STATUSES.includes(body.status)) {
        return NextResponse.json({ message: "Invalid status" }, { status: 400 });
      }
      const doc = await Career.findByIdAndUpdate(id, { status: body.status }, { new: true });
      if (!doc) return notFound();
      return NextResponse.json({ message: "Status updated", data: doc });
    }

    const parsed = parseCareer(body);
    if (typeof parsed === "string") return NextResponse.json({ message: parsed }, { status: 400 });

    const doc = await Career.findByIdAndUpdate(id, parsed, { new: true, runValidators: true });
    if (!doc) return notFound();
    return NextResponse.json({ message: "Job saved", data: doc });
  } catch (error) {
    if (isDuplicateKey(error)) {
      return NextResponse.json({ message: "A job with this slug already exists" }, { status: 409 });
    }
    console.error(error);
    return NextResponse.json({ message: "Failed to save job" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Context) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    await connectDB();
    const doc = await Career.findByIdAndDelete(id);
    if (!doc) return notFound();
    return NextResponse.json({ message: "Job deleted" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to delete job" }, { status: 500 });
  }
}
