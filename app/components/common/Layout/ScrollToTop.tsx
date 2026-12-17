"use client";

import { useEffect, useState } from "react";
import { useLenis } from "./LenisProvider";

const R = 21; // ring radius: stroke (3px) sits fully inside the 48px button
const C = 2 * Math.PI * R;

// Round "back to top" button, bottom-left. A ring round its edge fills with scroll progress through the page.
export default function ScrollToTop() {
  const { scrollTo } = useLenis();
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      setShow(y > window.innerHeight * 0.8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => scrollTo(0)}
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 left-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-white text-primary shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-[0_10px_28px_rgba(16,75,166,0.35)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:bottom-8 md:left-8 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Progress ring: track, then the filled arc */}
      <svg viewBox="0 0 48 48" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full -rotate-90">
        <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="3" />
        <circle
          cx="24"
          cy="24"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="butt"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
          className={progress > 0.001 ? "" : "opacity-0"}
        />
      </svg>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="relative block transition-transform duration-300 group-hover:scale-110"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
