import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import { countByMainCategory } from "@/app/lib/form-submission-filters";
import { mainCategory } from "@/app/types/formSubmission";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";

export async function GET(request: NextRequest) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const params = request.nextUrl.searchParams;
    const start = params.get("start");
    const end = params.get("end");
    const bucket = params.get("bucket") === "month" ? "month" : "day";
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!start || !end || !datePattern.test(start) || !datePattern.test(end)) {
      return NextResponse.json({ message: "A valid start and end date are required" }, { status: 400 });
    }
    const startDate = new Date(`${start}T00:00:00.000Z`);
    const endDate = new Date(`${end}T00:00:00.000Z`);
    if (
      !Number.isFinite(startDate.valueOf()) ||
      !Number.isFinite(endDate.valueOf()) ||
      startDate.toISOString().slice(0, 10) !== start ||
      endDate.toISOString().slice(0, 10) !== end ||
      startDate > endDate
    ) {
      return NextResponse.json({ message: "The selected date range is invalid" }, { status: 400 });
    }
    const exclusiveEnd = new Date(endDate);
    exclusiveEnd.setUTCDate(exclusiveEnd.getUTCDate() + 1);
    const match = { submittedAt: { $gte: startDate, $lt: exclusiveEnd } };
    // The same number of days just before the range, for the "vs previous period" change.
    const previousStart = new Date(startDate.valueOf() - (exclusiveEnd.valueOf() - startDate.valueOf()));
    const previousMatch = { submittedAt: { $gte: previousStart, $lt: startDate } };
    const dateFormat = bucket === "month" ? "%Y-%m" : "%Y-%m-%d";
    const [total, previousTotal, groupedStatuses, groupedCategories, topPages, timeline, topProducts, topForms, recent] = await Promise.all([
      FormSubmission.countDocuments(match),
      FormSubmission.countDocuments(previousMatch),
      FormSubmission.aggregate([{ $match: match }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
      FormSubmission.aggregate([{ $match: match }, { $group: { _id: "$category", count: { $sum: 1 } } }]),
      FormSubmission.aggregate([
        { $match: match },
        { $group: { _id: "$pageUrl", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } },
        { $limit: 5 },
      ]),
      FormSubmission.aggregate([
        { $match: match },
        { $group: { _id: { $dateToString: { format: dateFormat, date: "$submittedAt", timezone: "UTC" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      FormSubmission.aggregate([
        { $match: match },
        { $unwind: "$answers" },
        { $unwind: "$answers.value" },
        { $match: { "answers.key": { $regex: "^(product|interest|model)", $options: "i" }, "answers.value": { $type: "string" } } },
        { $group: { _id: { $trim: { input: "$answers.value" } }, count: { $sum: 1 } } },
        { $match: { _id: { $ne: "" } } },
        { $sort: { count: -1, _id: 1 } },
        { $limit: 5 },
      ]),
      FormSubmission.aggregate([
        { $match: match },
        { $group: { _id: "$formKey", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } },
        { $limit: 6 },
      ]),
      // Latest enquiries in the range, for the dashboard's "Recent enquiries" list.
      FormSubmission.find(match)
        .sort({ submittedAt: -1 })
        .limit(6)
        .select({ formKey: 1, category: 1, status: 1, submittedAt: 1, "contact.name": 1, "contact.email": 1, "contact.company": 1 })
        .lean(),
    ]);

    const statuses = Object.fromEntries(groupedStatuses.map((item) => [item._id, item.count]));
    const categories = countByMainCategory(groupedCategories);

    return NextResponse.json({
      total,
      previousTotal,
      statuses,
      categories,
      topPages: topPages.map((item) => ({ pageUrl: item._id, count: item.count })),
      timeline: timeline.map((item) => ({ date: item._id, count: item.count })),
      topProducts: topProducts.map((item) => ({ name: item._id, count: item.count })),
      topForms: topForms.map((item) => ({ formKey: item._id, count: item.count })),
      // Older records with a retired category show under their main one
      recent: recent.map((item) => ({ ...item, category: mainCategory(String(item.category)) })),
    });
  } catch (error) {
    console.error("Failed to fetch enquiry dashboard summary", error);
    return NextResponse.json({ message: "Failed to fetch enquiry dashboard" }, { status: 500 });
  }
}
