/**
 * reCAPTCHA v2, on the server: checks a visitor's token with Google.
 *
 * Off until RECAPTCHA_SECRET_KEY_GS is set. Set it together with
 * RECAPTCHA_SITE_KEY_GS, from the same key: a secret without a site key
 * turns every form submission away, because the browser sends no token.
 */

const VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";
const VERIFY_TIMEOUT_MS = 8000;

export type RecaptchaResult = { ok: true } | { ok: false; status: number; message: string };

export async function verifyRecaptcha(token: string | null, ip: string): Promise<RecaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY_GS;
  if (!secret) return { ok: true };

    if (!token || token.length > 4000) {
    return { ok: false, status: 400, message: "Please confirm you are not a robot and try again." };
  }

  const params = new URLSearchParams({ secret, response: token });
  if (ip && ip !== "unknown") params.set("remoteip", ip);

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
      cache: "no-store",
    });
    const result = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
    if (result.success === true) return { ok: true };

    console.warn("reCAPTCHA rejected a form submission", result["error-codes"]);
    return { ok: false, status: 400, message: "We could not confirm you are not a robot. Please try again." };
  } catch (error) {
    console.error("reCAPTCHA verification failed", error);
    return { ok: false, status: 503, message: "We could not check this form for spam just now. Please try again in a moment." };
  }
}
