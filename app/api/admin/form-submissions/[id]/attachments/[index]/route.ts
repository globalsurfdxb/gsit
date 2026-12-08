import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import type { FormAttachment } from "@/app/types/formSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { getPublicDropboxLink } from "@/app/lib/form-attachments";

// Opens a visitor upload: redirects to its Dropbox share link. Older uploads were
// saved without a link, so one is created the first time they are opened and kept.
// The file is looked up by submission + position, never by a client-given path.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; index: string }> },
) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id, index } = await params;
  const position = Number(index);
  if (!mongoose.isValidObjectId(id) || !Number.isInteger(position) || position < 0) {
    return NextResponse.json({ message: "Attachment not found" }, { status: 404 });
  }

  try {
    await connectDB();
    const submission = await FormSubmission.findById(id)
      .select("attachments")
      .lean<{ attachments?: FormAttachment[] }>();
    const attachment = submission?.attachments?.[position];
    if (!attachment) {
      return NextResponse.json({ message: "Attachment not found" }, { status: 404 });
    }

    let link = attachment.url;
    if (!link) {
      link = await getPublicDropboxLink(attachment.path);
      await FormSubmission.updateOne({ _id: id }, { $set: { [`attachments.${position}.url`]: link } });
    }
    const response = NextResponse.redirect(link);
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Failed to open form attachment", error);
    return NextResponse.json({ message: "Could not open this file" }, { status: 500 });
  }
}
