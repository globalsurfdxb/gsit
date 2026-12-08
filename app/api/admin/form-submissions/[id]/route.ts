import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { FORM_NOTE_MAX_LENGTH, FORM_SUBMISSION_STATUSES } from "@/app/types/formSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

/** Updates a submission's status and/or adds a team note: body { status?, note? }. */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = (await request.json()) as { status?: unknown; note?: unknown };
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ message: "Invalid submission ID" }, { status: 400 });
    }

    const update: Record<string, unknown> = {};
    if (body.status !== undefined) {
      if (!FORM_SUBMISSION_STATUSES.includes(body.status as (typeof FORM_SUBMISSION_STATUSES)[number])) {
        return NextResponse.json({ message: "Invalid status" }, { status: 400 });
      }
      update.$set = { status: body.status };
    }
    if (body.note !== undefined) {
      const text = typeof body.note === "string" ? body.note.trim() : "";
      if (!text) {
        return NextResponse.json({ message: "Write a note before saving it" }, { status: 400 });
      }
      if (text.length > FORM_NOTE_MAX_LENGTH) {
        return NextResponse.json(
          { message: `Notes can be up to ${FORM_NOTE_MAX_LENGTH} characters` },
          { status: 400 },
        );
      }
      update.$push = { notes: { text, createdAt: new Date() } };
    }
    if (Object.keys(update).length === 0) {
      return NextResponse.json({ message: "Nothing to update" }, { status: 400 });
    }

    await connectDB();
    const submission = await FormSubmission.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!submission) {
      return NextResponse.json({ message: "Submission not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Submission updated", data: submission });
  } catch (error) {
    console.error("Failed to update form submission", error);
    return NextResponse.json({ message: "Failed to update submission" }, { status: 500 });
  }
}
