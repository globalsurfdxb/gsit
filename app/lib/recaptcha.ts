/**
 * reCAPTCHA v2 "I'm not a robot" checkbox, in the browser.
 *
 * The site key comes from the server (/api/recaptcha, which reads
 * RECAPTCHA_SITE_KEY_GS), so no NEXT_PUBLIC_ variable is needed and a changed key
 * takes effect without a rebuild. Off until that variable is set: the checkbox is
 * not shown and forms submit as before.
 */

type Grecaptcha = {
  render: (container: HTMLElement, params: Record<string, unknown>) => number;
  getResponse: (widgetId: number) => string;
  reset: (widgetId: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __onRecaptchaLoad?: () => void;
  }
}

export const RECAPTCHA_HEADER = "x-recaptcha-token";
/** Set on the checkbox's container to its widget id, so a form can find its own checkbox. */
export const RECAPTCHA_WIDGET_ATTR = "data-recaptcha-widget-id";

const TICK_MESSAGE = "Please tick “I’m not a robot” before sending.";

let siteKeyPromise: Promise<string> | null = null;
let scriptPromise: Promise<Grecaptcha> | null = null;

/** The site key, or "" when reCAPTCHA is off. Asked from the server once per page. */
export function getRecaptchaSiteKey() {
  siteKeyPromise ??= fetch("/api/recaptcha", { cache: "no-store" })
    .then((response) => (response.ok ? response.json() : { siteKey: "" }))
    .then((result: { siteKey?: unknown }) => (typeof result.siteKey === "string" ? result.siteKey : ""))
    .catch(() => {
      siteKeyPromise = null; // let the next form try again
      return "";
    });
  return siteKeyPromise;
}

/** Loads Google's script once per page. */
export function loadRecaptcha() {
  scriptPromise ??= new Promise<Grecaptcha>((resolve, reject) => {
    window.__onRecaptchaLoad = () => resolve(window.grecaptcha!);
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit&onload=__onRecaptchaLoad";
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("The spam check could not load. Please check your connection and reload the page."));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

/**
 * The token from the checkbox inside `form`, and a function that clears the
 * checkbox (a token is valid once). Null when reCAPTCHA is off. Throws, with a
 * message for the visitor, when the box is not ticked or its tick has expired.
 */
export async function readRecaptchaToken(
  form?: HTMLFormElement | null,
): Promise<{ token: string; reset: () => void } | null> {
  if (!(await getRecaptchaSiteKey())) return null;
  const grecaptcha = window.grecaptcha;
  const container = form?.querySelector<HTMLElement>(`[${RECAPTCHA_WIDGET_ATTR}]`);
  const widgetId = Number(container?.getAttribute(RECAPTCHA_WIDGET_ATTR));
  if (!grecaptcha || !container || Number.isNaN(widgetId)) throw new Error(TICK_MESSAGE);

  const token = grecaptcha.getResponse(widgetId);
  if (!token) throw new Error(TICK_MESSAGE);
  return { token, reset: () => grecaptcha.reset(widgetId) };
}
