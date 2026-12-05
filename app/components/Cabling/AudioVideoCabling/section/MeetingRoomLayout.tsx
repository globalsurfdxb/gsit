"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import MeetingRoomDiagram, { type ZoneId } from "./MeetingRoomDiagram";
import DiagramScroller from "./DiagramScroller";

interface MeetingRoomArea {
  id: ZoneId;
  number: string;
  title: string;
  chip: string;
  description: string;
}

interface MeetingRoomLayoutData {
  header: SectionHeaderData;
  figureTitle: string;
  figureSubtitle: string;
  allLabel: string;
  areas: readonly MeetingRoomArea[];
}

const LEGEND = [
  { label: "Cat6A / network", swatch: "h-1.5 w-[22px] border-y-2 border-t-[#1D5FD6] border-b-[#4D8DF0]" },
  { label: "Speaker line", swatch: "w-[22px] border-t-[2.6px] border-[#0FA3A6]" },
  { label: "Under-floor duct", swatch: "w-[22px] border-t-[2.6px] border-dashed border-[#E0940F]" },
  { label: "Cable label", swatch: "h-2 w-3 rounded-[2px] border border-[#C99A2E] bg-[#FED78A]" },
];

const AUTO_SEQUENCE: (ZoneId | null)[] = ["1", "2", "3", null];

export default function MeetingRoomLayout({ data }: { data: MeetingRoomLayoutData }) {
  const [locked, setLocked] = useState<ZoneId | null>(null);
  const [hovered, setHovered] = useState<ZoneId | null>(null);
  const [auto, setAuto] = useState<ZoneId | null>(null);
  // Once the visitor clicks a zone, the auto-cycle stops for good.
  const [clicked, setClicked] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRef = useRef(AUTO_SEQUENCE.length - 1); // starts on "all", first tick shows 01

  // Track whether the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Cycle through the zones every 3s while on screen. Hover pauses it (resumes on leave); a click stops it.
  const paused = clicked || hovered !== null || !inView;
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      stepRef.current = (stepRef.current + 1) % AUTO_SEQUENCE.length;
      setAuto(AUTO_SEQUENCE[stepRef.current]);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const active = hovered ?? (clicked ? locked : auto);
  // With nothing selected the first row stays highlighted, as in the design.
  const highlightedRow = active ?? data.areas[0]?.id;

  const hover = (zone: ZoneId | null) => setHovered(zone);

  const select = (zone: ZoneId | "all") => {
    setClicked(true);
    setHovered(null);
    setLocked((current) => (zone === "all" || current === zone ? null : zone));
  };

  const onRowKey = (event: KeyboardEvent, zone: ZoneId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select(zone);
    }
  };

  const chipClass = (pressed: boolean) =>
    `cursor-pointer rounded-full border px-3.5 py-[7px] text-[13px] font-medium leading-[1.3] transition-[border-color] ${
      pressed
        ? "border-primary bg-primary text-white"
        : "border-[#C9D8EE] bg-white text-primary hover:border-primary"
    }`;

  return (
    <section ref={sectionRef} id="inside-room" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[442px]" />

        <div className="mt-52 grid items-start gap-8 xl:grid-cols-[minmax(0,807fr)_minmax(0,770fr)] xl:gap-[42px]">
          {/* Diagram */}
          <figure className="min-w-0 rounded-[20px] border border-[#E7ECF3] bg-white p-3 sm:p-4">
            <div className="mb-3 flex flex-col gap-1 border-b border-[#E7ECF3] pb-3 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#6B7280] sm:flex-row sm:justify-between sm:gap-3">
              <span>{data.figureTitle}</span>
              <span>{data.figureSubtitle}</span>
            </div>

            <div role="group" aria-label="Highlight a part of the room" className="mb-2.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={!locked} onClick={() => select("all")} className={chipClass(!active)}>
                {data.allLabel}
              </button>
              {data.areas.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  aria-pressed={locked === area.id}
                  onClick={() => select(area.id)}
                  className={chipClass(active === area.id)}
                >
                  {area.number} {area.chip}
                </button>
              ))}
            </div>

            <DiagramScroller>
              <MeetingRoomDiagram active={active} onHover={hover} onSelect={select} />
            </DiagramScroller>

            <figcaption className="mt-3 flex flex-wrap gap-x-[22px] gap-y-2 text-[13px] text-[#6B7280]">
              {LEGEND.map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className={`inline-block ${item.swatch}`} />
                  {item.label}
                </span>
              ))}
            </figcaption>
          </figure>

          {/* Zone rows */}
          <div className="flex flex-col gap-2 xl:gap-4">
            {data.areas.map((area, index) => {
              const on = highlightedRow === area.id;
              const isLast = index === data.areas.length - 1;
              return (
                <article
                  key={area.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={locked === area.id}
                  onMouseEnter={() => hover(area.id)}
                  onMouseLeave={() => hover(null)}
                  onClick={() => select(area.id)}
                  onKeyDown={(event) => onRowKey(event, area.id)}
                  className={`flex cursor-pointer gap-4 py-5 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary/40 md:py-6 ${
                    isLast ? "" : `border-b ${on ? "border-primary" : "border-[#D3D3D3]"}`
                  }`}
                >
                  <span
                    className={`grid size-[42px] shrink-0 place-items-center rounded-lg text-18 ${
                      on ? "bg-primary text-white" : "bg-[#F8F9FD] text-primary"
                    }`}
                  >
                    {area.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className={`text-18-medium mb-2 transition-colors duration-300 ${on ? "text-primary" : "text-paragraph"}`}>
                      {area.title}
                    </h3>
                    <p className={`text-18 transition-colors duration-300 ${on ? "text-paragraph" : "text-[#A9A9A9]"}`}>
                      {area.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
