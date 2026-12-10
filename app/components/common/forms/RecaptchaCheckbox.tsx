"use client";

import { useEffect, useRef, useState } from "react";
import { RECAPTCHA_WIDGET_ATTR, getRecaptchaSiteKey, loadRecaptcha } from "@/app/lib/recaptcha";

// Size of Google's "normal" checkbox widget.
const WIDGET_WIDTH = 304;
const WIDGET_HEIGHT = 78;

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
  const frameRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [scale, setScale] = useState(1);

  // Fit the fixed-size widget to the width the form gives it.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !enabled) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width > 0) setScale(Math.min(1, width / WIDGET_WIDTH));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [enabled]);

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
      {/* The widget is a fixed 304×78px. When the form is narrower, shrink it to fit
          and shrink the reserved height with it, so it never overflows the card.
          The widget is absolutely positioned so its fixed 304px width does not count
          toward the min-content width of the form: a grid or flex column around it is
          not stretched wider than the screen. The frame takes its width from its parent,
          so the parent must stretch it (block / flex-col / grid; not items-start / w-fit). */}
      <div ref={frameRef} className="relative w-full overflow-hidden" style={{ height: WIDGET_HEIGHT * scale }}>
        <div
          ref={hostRef}
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: WIDGET_WIDTH, minHeight: WIDGET_HEIGHT, transform: scale < 1 ? `scale(${scale})` : undefined }}
        />
      </div>
      {loadError && <p className="pt-1 text-xs leading-4 text-red-700" role="alert">{loadError}</p>}
    </div>
  );
}
