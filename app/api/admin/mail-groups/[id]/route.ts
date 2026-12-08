import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { connectDB } from "@/lib/db/connect";
import MailGroup from "@/app/models/MailGroup";
import { parseGroup } from "../shared";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Context) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Group not found" }, { status: 404 });

    await connectDB();
    const existing = await MailGroup.findById(id);
    if (!existing) return NextResponse.json({ message: "Group not found" }, { status: 404 });

    const parsed = parseGroup(await req.json(), existing.isDefault);
    if (typeof parsed === "string") return NextResponse.json({ message: parsed }, { status: 400 });

    if (parsed.formKeys.length) {
      await MailGroup.updateMany({ _id: { $ne: existing._id } }, { $pull: { formKeys: { $in: parsed.formKeys } } });
    }
    existing.set(parsed);
    await existing.save();
    return NextResponse.json({ message: "Group saved", data: existing });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to save group" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Context) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Group not found" }, { status: 404 });

    await connectDB();
    const existing = await MailGroup.findById(id);
    if (!existing) return NextResponse.json({ message: "Group not found" }, { status: 404 });
    if (existing.isDefault) {
      return NextResponse.json({ message: "The default group cannot be deleted" }, { status: 400 });
    }
    // Its forms fall back to the default group automatically.
    await existing.deleteOne();
    return NextResponse.json({ message: "Group deleted" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to delete group" }, { status: 500 });
  }
}
