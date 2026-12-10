import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { connectDB } from "@/lib/db/connect";
import Service from "@/app/models/Service";

// Publishes or hides one or more CMS pages. Hiding keeps the content; the
// public /[slug] page just returns 404 until the page is published again.
export async function POST(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { ids, published } = await req.json();

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ message: "No services selected" }, { status: 400 });
    }
    if (typeof published !== "boolean") {
      return NextResponse.json({ message: "`published` must be true or false" }, { status: 400 });
    }

    await connectDB();
    const result = await Service.updateMany({ _id: { $in: ids } }, { $set: { published } });

    // Make sure a cached copy of the page is not served after the change.
    const docs = await Service.find({ _id: { $in: ids } }).select("slug").lean<{ slug: string }[]>();
    for (const doc of docs) revalidatePath(`/${doc.slug}`);

    const count = result.matchedCount;
    const noun = `service${count === 1 ? "" : "s"}`;
    return NextResponse.json({
      message: published ? `${count} ${noun} published` : `${count} ${noun} hidden`,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to update visibility" },
      { status: 500 },
    );
  }
}
