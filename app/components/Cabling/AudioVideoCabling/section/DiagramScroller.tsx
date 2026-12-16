"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import styles from "./MeetingRoomLayout.module.css";

/**
 * Horizontal scroll area with a slim, theme-coloured scroll bar.
 * The bar only appears when the content is wider than the viewport (small screens),
 * so visitors can see the diagram scrolls sideways. The thumb can be dragged
 * and the track tapped to jump.
 */
export default function DiagramScroller({
  children,
  barClassName = "h-1.5",
  label,
}: {
  children: ReactNode;
  barClassName?: string; // track height (and spacing) override, e.g. "h-1" for a slimmer bar
  label?: string; // opt-in: makes the scroll area a focusable, named region (keyboard scrolling)
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startScroll: number } | null>(null);
  const [bar, setBar] = useState({ visible: false, size: 100, offset: 0 });

  const update = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollWidth, clientWidth, scrollLeft } = el;
    const overflow = scrollWidth - clientWidth;
    if (overflow <= 1) {
      setBar((b) => (b.visible ? { visible: false, size: 100, offset: 0 } : b));
      return;
    }
    const size = (clientWidth / scrollWidth) * 100;
    setBar({ visible: true, size, offset: (scrollLeft / overflow) * (100 - size) });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [update]);

  // Map a horizontal pixel distance on the track to a scroll distance.
  const trackToScroll = (dx: number) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return 0;
    const thumbPx = (bar.size / 100) * track.clientWidth;
    const free = track.clientWidth - thumbPx;
    return free > 0 ? (dx / free) * (el.scrollWidth - el.clientWidth) : 0;
  };

  const onThumbDown = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startScroll: scrollRef.current?.scrollLeft ?? 0 };
  };

  const onThumbMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = scrollRef.current;
    if (!drag || !el) return;
    el.scrollLeft = drag.startScroll + trackToScroll(e.clientX - drag.startX);
  };

  const onThumbUp = () => {
    dragRef.current = null;
  };

  const onTrackDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    el.scrollTo({ left: ratio * el.scrollWidth - el.clientWidth / 2, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={scrollRef}
        onScroll={update}
        className={`overflow-x-auto ${styles.noScrollbar}`}
        {...(label ? { tabIndex: 0, role: "region", "aria-label": label } : {})}
      >
        {children}
      </div>

      {bar.visible && (
        <div
          ref={trackRef}
          onPointerDown={onTrackDown}
          role="presentation"
          className={`relative mt-3 ${barClassName} cursor-pointer touch-none rounded-full bg-[#E7ECF3]`}
        >
          <div
            onPointerDown={onThumbDown}
            onPointerMove={onThumbMove}
            onPointerUp={onThumbUp}
            onPointerCancel={onThumbUp}
            className="absolute inset-y-0 cursor-grab rounded-full bg-primary active:cursor-grabbing"
            style={{ width: `${bar.size}%`, left: `${bar.offset}%` }}
          />
        </div>
      )}
    </div>
  );
}
