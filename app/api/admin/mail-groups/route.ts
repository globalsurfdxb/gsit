import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { connectDB } from "@/lib/db/connect";
import MailGroup from "@/app/models/MailGroup";
import { ensureDefaultGroup } from "@/app/lib/mail/notify";
import { parseGroup } from "./shared";

export async function GET(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await ensureDefaultGroup();
    const groups = await MailGroup.find().sort({ isDefault: -1, createdAt: 1 }).lean();
    return NextResponse.json({
      data: groups,
      configured: Boolean(process.env.RESEND_API_KEY_GS),
      from: process.env.MAIL_FROM_GS || "GS IT Website <onboarding@resend.dev>",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to load mail groups" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const parsed = parseGroup(await req.json(), false);
    if (typeof parsed === "string") return NextResponse.json({ message: parsed }, { status: 400 });

    await connectDB();
    // A form belongs to one group: take the chosen forms out of every other group.
    if (parsed.formKeys.length) {
      await MailGroup.updateMany({}, { $pull: { formKeys: { $in: parsed.formKeys } } });
    }
    const group = await MailGroup.create({ ...parsed, isDefault: false });
    return NextResponse.json({ message: "Group created", data: group }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to create group" }, { status: 500 });
  }
}
