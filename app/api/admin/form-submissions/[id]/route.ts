import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { FORM_SUBMISSION_STATUSES } from "@/app/types/formSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const { status } = await request.json();
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ message: "Invalid submission ID" }, { status: 400 });
    }
    if (!FORM_SUBMISSION_STATUSES.includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    await connectDB();
    const submission = await FormSubmission.findByIdAndUpdate(id, { status }, { new: true });
    if (!submission) {
      return NextResponse.json({ message: "Submission not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Submission status updated", data: submission });
  } catch (error) {
    console.error("Failed to update form submission", error);
    return NextResponse.json({ message: "Failed to update submission" }, { status: 500 });
  }
}
