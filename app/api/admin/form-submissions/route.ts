import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { submissionFilterFromParams } from "@/app/lib/form-submission-filters";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 20, 1), 100);
    const filter = submissionFilterFromParams(searchParams);
    // Same filters without category, so the category tabs can show their counts.
    const filterWithoutCategory = { ...filter };
    delete filterWithoutCategory.category;

    await connectDB();
    const [data, total, categoryCounts] = await Promise.all([
      FormSubmission.find(filter)
        .sort({ submittedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      FormSubmission.countDocuments(filter),
      FormSubmission.aggregate([
        { $match: filterWithoutCategory },
        { $group: { _id: "$category", count: { $sum: 1 } } },
      ]),
    ]);

    return NextResponse.json({
      data,
      total,
      page,
      totalPages: Math.max(Math.ceil(total / limit), 1),
      categoryCounts: Object.fromEntries(categoryCounts.map((item) => [item._id, item.count])),
    });
  } catch (error) {
    console.error("Failed to fetch form submissions", error);
    return NextResponse.json({ message: "Failed to fetch form submissions" }, { status: 500 });
  }
}
