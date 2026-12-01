import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { FORM_CATEGORIES, FORM_SUBMISSION_STATUSES } from "@/app/types/formSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 20, 1), 100);
    const category = searchParams.get("category") ?? "";
    const status = searchParams.get("status") ?? "";
    const filter: Record<string, string> = {};

    if (FORM_CATEGORIES.includes(category as (typeof FORM_CATEGORIES)[number])) {
      filter.category = category;
    }
    if (FORM_SUBMISSION_STATUSES.includes(status as (typeof FORM_SUBMISSION_STATUSES)[number])) {
      filter.status = status;
    }

    await connectDB();
    const [data, total] = await Promise.all([
      FormSubmission.find(filter)
        .sort({ submittedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      FormSubmission.countDocuments(filter),
    ]);

    return NextResponse.json({
      data,
      total,
      page,
      totalPages: Math.max(Math.ceil(total / limit), 1),
    });
  } catch (error) {
    console.error("Failed to fetch form submissions", error);
    return NextResponse.json({ message: "Failed to fetch form submissions" }, { status: 500 });
  }
}
