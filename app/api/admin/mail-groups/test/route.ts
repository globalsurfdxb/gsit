import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/utils/verifyAdmin";
import { cleanEmailList, sendTestEmail } from "@/app/lib/mail/notify";

/** Sends a sample email to the addresses currently typed in the form (saved or not). */
export async function POST(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  if (!process.env.RESEND_API_KEY_GS) {
    return NextResponse.json({ message: "RESEND_API_KEY is not set on the server" }, { status: 400 });
  }
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const to = cleanEmailList(body.to);
    const cc = cleanEmailList(body.cc);
    const bcc = cleanEmailList(body.bcc);
    if (!to || !cc || !bcc) return NextResponse.json({ message: "One of the addresses is not a valid email" }, { status: 400 });
    if (to.length === 0) return NextResponse.json({ message: "Add at least one To address" }, { status: 400 });

    const id = await sendTestEmail({ to, cc, bcc });
    return NextResponse.json({ message: `Test email sent to ${[...to, ...cc, ...bcc].join(", ")}`, id });
  } catch (error) {
    console.error("Test email failed", error);
    const reason = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ message: `Resend refused the email: ${reason}` }, { status: 502 });
  }
}
