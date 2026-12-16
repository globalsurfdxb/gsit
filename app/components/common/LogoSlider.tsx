"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";

const SWAP_INTERVAL = 3100;
const FADE_DURATION = 2.1;

export interface PartnerItem {
  src: string;
  alt: string;
}

interface LogoSliderProps {
  partnersData: PartnerItem[];
  gridgap?: string;
}

function getVisibleCount(width: number, slidecount: number) {
  if (width < 768) return 3;
  if (width < 1440) return 5;
  return slidecount;
}

// First `count` logos are shown; the rest wait in a queue, in order.
function initialState(total: number, count: number) {
  const n = Math.min(count, total);
  return {
    shown: Array.from({ length: n }, (_, i) => i),
    queue: Array.from({ length: total - n }, (_, i) => n + i),
  };
}

// Shows a few logos at a time. Every few seconds one slot fades out and comes back with the next hidden logo;
// the logo it replaced goes to the back of the queue, so every logo gets shown in turn.
export default function LogoSlider({
  partnersData,
  slidecount = 5,
  imgheight = "h-[42px] lg:h-[50px] 2xl:h-[73px]",
  gridgap = "gap-6 md:gap-10",
}: LogoSliderProps & { slidecount?: number; imgheight?: string }) {
  // SSR-safe start (no window); corrected to the viewport's count right after mount.
  const [slotCount, setSlotCount] = useState(Math.min(slidecount, partnersData.length));
  const [shown, setShown] = useState(() => initialState(partnersData.length, slotCount).shown);

  const shownRef = useRef<number[]>(shown);
  const queueRef = useRef<number[]>(initialState(partnersData.length, slotCount).queue);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastSwappedSlotRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);
  const isVisibleRef = useRef(true);

  // ─── Responsive slot count ────────────────────────────────────────────────
  useEffect(() => {
    let lastCount = -1;
    const update = () => {
      const count = Math.min(getVisibleCount(window.innerWidth, slidecount), partnersData.length);
      if (count === lastCount) return; // resize within the same breakpoint: keep the rotation going
      lastCount = count;
      const next = initialState(partnersData.length, count);
      queueRef.current = next.queue;
      shownRef.current = next.shown;
      lastSwappedSlotRef.current = null;
      isAnimatingRef.current = false;
      itemRefs.current.forEach((el) => {
        if (el) {
          gsap.killTweensOf(el);
          gsap.set(el, { opacity: 1 });
        }
      });
      setSlotCount(count);
      setShown(next.shown);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [partnersData.length, slidecount]);

  // ─── Pause while tab is hidden ────────────────────────────────────────────
  useEffect(() => {
    const onVisibility = () => {
      isVisibleRef.current = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // ─── Core swap ────────────────────────────────────────────────────────────
  const runSwap = useCallback(() => {
    if (isAnimatingRef.current || !isVisibleRef.current) return;
    if (queueRef.current.length === 0) return;

    const slots = Array.from({ length: slotCount }, (_, i) => i).filter((i) => i !== lastSwappedSlotRef.current);
    if (slots.length === 0) return;
    const slotIndex = slots[Math.floor(Math.random() * slots.length)];

    const el = itemRefs.current[slotIndex];
    if (!el) return;

    isAnimatingRef.current = true;
    lastSwappedSlotRef.current = slotIndex;

    gsap.to(el, {
      opacity: 0,
      duration: FADE_DURATION,
      ease: "power1.inOut",
      onComplete: () => {
        // Swap through React state (not img.src): next/image sets srcset, which would keep showing the old logo.
        const nextIndex = queueRef.current.shift()!;
        queueRef.current.push(shownRef.current[slotIndex]);
        shownRef.current = shownRef.current.map((v, i) => (i === slotIndex ? nextIndex : v));
        setShown(shownRef.current);
        gsap.to(el, {
          opacity: 1,
          duration: FADE_DURATION,
          ease: "power1.inOut",
          delay: 0.1,
          onComplete: () => {
            isAnimatingRef.current = false;
          },
        });
      },
    });
  }, [slotCount]);

  // ─── Interval ─────────────────────────────────────────────────────────────
  useEffect(() => {
    // Nothing to rotate in when every logo is already visible.
    if (partnersData.length <= slotCount) return;
    const items = itemRefs.current;
    const id = setInterval(runSwap, SWAP_INTERVAL);
    return () => {
      clearInterval(id);
      items.forEach((el) => {
        if (el) gsap.killTweensOf(el);
      });
      isAnimatingRef.current = false;
    };
  }, [runSwap, partnersData.length, slotCount]);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className={`${gridgap} grid items-center`} style={{ gridTemplateColumns: `repeat(${slotCount}, minmax(0, 1fr))` }}>
      {shown.slice(0, slotCount).map((dataIndex, slotIndex) => {
        const partner = partnersData[dataIndex];
        if (!partner) return null;
        return (
          <div
            key={slotIndex}
            ref={(el) => {
              itemRefs.current[slotIndex] = el;
            }}
            className="flex items-center"
          >
            <Image
              src={partner.src}
              alt={partner.alt}
              width={190}
              height={73}
              unoptimized // logos are small files: serve them as-is so their edges stay crisp (no re-compression at quality 75)
              className={`w-auto pointer-events-none ${imgheight}`}
            />
          </div>
        );
      })}
    </div>
  );
}
