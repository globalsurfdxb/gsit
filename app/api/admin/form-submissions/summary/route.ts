import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const [total, groupedStatuses, groupedCategories, topPages, recent] = await Promise.all([
      FormSubmission.countDocuments(),
      FormSubmission.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      FormSubmission.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
      FormSubmission.aggregate([
        { $group: { _id: "$pageUrl", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } },
        { $limit: 5 },
      ]),
      FormSubmission.find()
        .select("category formKey pageUrl contact.name contact.email status submittedAt")
        .sort({ submittedAt: -1 })
        .limit(8)
        .lean(),
    ]);

    const statuses = Object.fromEntries(groupedStatuses.map((item) => [item._id, item.count]));
    const categories = Object.fromEntries(groupedCategories.map((item) => [item._id, item.count]));

    return NextResponse.json({
      total,
      statuses,
      categories,
      topPages: topPages.map((item) => ({ pageUrl: item._id, count: item.count })),
      recent,
    });
  } catch (error) {
    console.error("Failed to fetch enquiry dashboard summary", error);
    return NextResponse.json({ message: "Failed to fetch enquiry dashboard" }, { status: 500 });
  }
}
