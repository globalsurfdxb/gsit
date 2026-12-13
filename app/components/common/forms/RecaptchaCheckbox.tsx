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
  const [siteKey, setSiteKey] = useState("");
  const enabled = Boolean(siteKey);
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

  // Step 1: ask whether reCAPTCHA is on. The wrapper stays display:none until it is.
  useEffect(() => {
    let active = true;
    getRecaptchaSiteKey().then((key) => {
      if (active) setSiteKey(key);
    });
    return () => {
      active = false;
    };
  }, []);

  // Step 2: render the widget only once the wrapper is visible. Rendering into a display:none
  // container (which happened when Google's script was already loaded, e.g. by another form on
  // the page) makes Google measure a 0×0 box and draw the frame and logo without the checkbox.
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !siteKey) return;
    // A fresh element per mount: Google cannot render twice into the same one.
    const slot = document.createElement("div");
    host.appendChild(slot);
    let active = true;

    loadRecaptcha()
      .then((grecaptcha) => {
        if (!active || !slot.isConnected) return;
        const widgetId = grecaptcha.render(slot, { sitekey: siteKey, theme });
        host.setAttribute(RECAPTCHA_WIDGET_ATTR, String(widgetId));
        setLoadError("");
      })
      .catch((error: Error) => {
        if (active) setLoadError(error.message);
      });

    return () => {
      active = false;
      host.removeAttribute(RECAPTCHA_WIDGET_ATTR);
      slot.remove();
    };
  }, [siteKey, theme]);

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
