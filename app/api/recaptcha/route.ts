import { NextResponse } from "next/server";

// Read at request time, so a key changed in the hosting settings applies without a rebuild.
export const dynamic = "force-dynamic";

/**
 * The reCAPTCHA site key for the browser. It is public by design (Google shows it
 * in every page that has the checkbox); the secret key never leaves the server.
 */
export function GET() {
  return NextResponse.json({ siteKey: process.env.RECAPTCHA_SITE_KEY_GS ?? "" });
}
