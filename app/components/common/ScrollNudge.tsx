"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

// A horizontally scrolling box that, on phones and tablets (below 1024px), slides its content a little to the left
// and back each time it comes into view, showing there is more to the right. Runs again after it leaves the screen
// and comes back; skipped when the content already fits, the user has scrolled it, or prefers reduced motion.
export default function ScrollNudge({ nudge = 80, children, ...props }: HTMLAttributes<HTMLDivElement> & { nudge?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return; // also called when it scrolls out: only nudge on the way in
        if (window.innerWidth >= 1024 || el.scrollLeft > 0) return;
        const distance = Math.min(nudge, el.scrollWidth - el.clientWidth);
        if (distance <= 0) return;
        timers.push(setTimeout(() => el.scrollTo({ left: distance, behavior: "smooth" }), 300));
        timers.push(setTimeout(() => el.scrollTo({ left: 0, behavior: "smooth" }), 1100));
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [nudge]);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
