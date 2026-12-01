import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import FormSubmission from "@/app/models/FormSubmission";

const MAX_BULK_DELETE_IDS = 500;

export async function DELETE(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body: unknown = await request.json();
    const ids =
      body && typeof body === "object" && "ids" in body && Array.isArray(body.ids)
        ? [...new Set(body.ids)]
        : [];

    if (
      ids.length === 0 ||
      ids.length > MAX_BULK_DELETE_IDS ||
      !ids.every((id) => typeof id === "string" && mongoose.isValidObjectId(id))
    ) {
      return NextResponse.json(
        { message: `Provide between 1 and ${MAX_BULK_DELETE_IDS} valid submission IDs` },
        { status: 400 },
      );
    }

    await connectDB();
    const result = await FormSubmission.deleteMany({ _id: { $in: ids } });

    return NextResponse.json({ deletedCount: result.deletedCount ?? 0 });
  } catch (error) {
    console.error("Failed to bulk delete form submissions", error);
    return NextResponse.json(
      { message: "Failed to delete selected submissions" },
      { status: 500 },
    );
  }
}
