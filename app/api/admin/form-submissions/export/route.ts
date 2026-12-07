import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import type { FormSubmission as FormSubmissionType } from "@/app/types/formSubmission";
import { submissionFilterFromParams } from "@/app/lib/form-submission-filters";
import { describeSubmission } from "@/app/lib/form-registry";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

const EXPORT_LIMIT = 5000;

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  in_progress: "In progress",
  contacted: "Contacted",
  closed: "Closed",
};

function csvCell(value: unknown) {
  let text = String(value ?? "");
  // Stop spreadsheet apps from running visitor text as a formula.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

/**
 * Downloads the submissions matching the list's filters as CSV. With one form chosen
 * (formKey), each of that form's answers gets its own column; otherwise answers are
 * combined into "Key details" and "Other details" columns.
 */
export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const filter = submissionFilterFromParams(searchParams);
    const singleForm = typeof filter.formKey === "string";

    await connectDB();
    const submissions = await FormSubmission.find(filter)
      .sort({ submittedAt: -1 })
      .limit(EXPORT_LIMIT)
      .lean<(FormSubmissionType & { _id: unknown })[]>();

    const views = submissions.map((submission) => describeSubmission(submission));

    // For a single form, one column per answer label, in the order they first appear.
    const answerColumns: string[] = [];
    if (singleForm) {
      for (const view of views) {
        for (const item of [...view.summary, ...view.details]) {
          if (!answerColumns.includes(item.label)) answerColumns.push(item.label);
        }
      }
    }

    const header = [
      "Received",
      "Name",
      "Company",
      "Email",
      "Phone",
      "Form",
      "Form type",
      "Status",
      ...(singleForm ? answerColumns : ["Key details", "Other details"]),
      "Message",
      "Files",
      "Page",
    ];

    const lines = submissions.map((submission, index) => {
      const view = views[index];
      const answers = [...view.summary, ...view.details];
      const answerCells = singleForm
        ? answerColumns.map((label) => answers.filter((item) => item.label === label).map((item) => item.value).join("; "))
        : [
          view.summary.map((item) => `${item.label}: ${item.value}`).join("; "),
          view.details.map((item) => `${item.label}: ${item.value}`).join("; "),
        ];
      return [
        new Date(submission.submittedAt).toISOString(),
        submission.contact?.name,
        submission.contact?.company,
        submission.contact?.email,
        submission.contact?.phone,
        view.title,
        view.variant?.title ?? "",
        STATUS_LABELS[submission.status] ?? submission.status,
        ...answerCells,
        view.message?.value ?? "",
        (submission.attachments ?? []).map((file) => file.name).join("; "),
        submission.pageUrl,
      ].map(csvCell).join(",");
    });

    const csv = `﻿${[header.map(csvCell).join(","), ...lines].join("\r\n")}`;
    const fileName = `form-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to export form submissions", error);
    return NextResponse.json({ message: "Failed to export form submissions" }, { status: 500 });
  }
}
