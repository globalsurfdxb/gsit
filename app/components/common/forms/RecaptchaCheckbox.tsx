"use client";

import { useEffect, useRef, useState } from "react";
import { RECAPTCHA_WIDGET_ATTR, getRecaptchaSiteKey, loadRecaptcha } from "@/app/lib/recaptcha";

type Props = {
  /** "dark" for forms on a dark background. */
  theme?: "light" | "dark";
  className?: string;
};

/**
 * Google's "I'm not a robot" checkbox. Place it inside the <form>: the form's
 * submit reads the token from it. Shows nothing while reCAPTCHA is not configured.
 */
export default function RecaptchaCheckbox({ theme = "light", className = "" }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    // A fresh element per mount: Google cannot render twice into the same one.
    const slot = document.createElement("div");
    host.appendChild(slot);
    let active = true;

    getRecaptchaSiteKey()
      .then(async (siteKey) => {
        if (!active || !siteKey) return;
        setEnabled(true);
        const grecaptcha = await loadRecaptcha();
        if (!active) return;
        const widgetId = grecaptcha.render(slot, { sitekey: siteKey, theme });
        host.setAttribute(RECAPTCHA_WIDGET_ATTR, String(widgetId));
      })
      .catch((error: Error) => {
        if (active) setLoadError(error.message);
      });

    return () => {
      active = false;
      host.removeAttribute(RECAPTCHA_WIDGET_ATTR);
      slot.remove();
    };
  }, [theme]);

  return (
    <div className={enabled ? className : "hidden"}>
      {/* The widget is 304px wide; scale it down on very narrow screens instead of overflowing. */}
      <div ref={hostRef} className="min-h-[78px] origin-left max-[360px]:scale-[0.85]" />
      {loadError && <p className="pt-1 text-xs leading-4 text-red-700" role="alert">{loadError}</p>}
    </div>
  );
}
