import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import type { FormAttachment } from "@/app/types/formSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { getDropboxTemporaryLink } from "@/lib/utils/connectDropbox";

// Visitor uploads are private in Dropbox. An admin opens one through this route,
// which looks the file up by submission + position (never by a client-given path)
// and redirects to a short-lived Dropbox link.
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

    const link = await getDropboxTemporaryLink(attachment.path);
    const response = NextResponse.redirect(link);
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Failed to open form attachment", error);
    return NextResponse.json({ message: "Could not open this file" }, { status: 500 });
  }
}
