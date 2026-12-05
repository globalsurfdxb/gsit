"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import DiagramScroller from "@/app/components/Cabling/AudioVideoCabling/section/DiagramScroller";
import CallRouteDiagram, {
  CallRouteDiagramLegend,
  type CallRouteLegendKey,
  type CallRouteZoneId,
} from "./CallRouteDiagram";

export type { CallRouteZoneId };

interface CallRouteArea {
  id: CallRouteZoneId;
  number: string;
  title: string;
  chip: string;
  description: string;
}

interface CallRouteLayoutData {
  header: SectionHeaderData;
  diagram: {
    ariaLabel: string;
    figureTitle: string;
    figureSubtitle: string;
    allLabel: string;
    legend: readonly { key: CallRouteLegendKey; label: string }[];
  };
  areas: readonly CallRouteArea[];
}

const AUTO_SEQUENCE: (CallRouteZoneId | null)[] = ["1", "2", "3", null];

/**
 * "Follow a Call From the Line to the Desk" — zone chips + rows that highlight together
 * with the isometric office diagram (auto-cycles every 3s; hover pauses, click stops).
 */
export default function CallRouteLayout({ data }: { data: CallRouteLayoutData }) {
  const [locked, setLocked] = useState<CallRouteZoneId | null>(null);
  const [hovered, setHovered] = useState<CallRouteZoneId | null>(null);
  const [auto, setAuto] = useState<CallRouteZoneId | null>(null);
  const [clicked, setClicked] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRef = useRef(AUTO_SEQUENCE.length - 1); // starts on "all", first tick shows 01

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
  const highlightedRow = active ?? data.areas[0]?.id;

  const hover = (zone: CallRouteZoneId | null) => setHovered(zone);
  const select = (zone: CallRouteZoneId | "all") => {
    setClicked(true);
    setHovered(null);
    setLocked((current) => (zone === "all" || current === zone ? null : zone));
  };
  const onRowKey = (event: KeyboardEvent, zone: CallRouteZoneId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select(zone);
    }
  };

  const chipClass = (pressed: boolean) =>
    `cursor-pointer rounded-full border px-3.5 py-[7px] text-[13px] font-medium leading-[1.3] transition-[border-color] ${
      pressed ? "border-primary bg-primary text-white" : "border-[#C9D8EE] bg-white text-primary hover:border-primary"
    }`;

  return (
    <section ref={sectionRef} id="call-route" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[640px]" />

        <div className="mt-52 grid items-start gap-8 xl:grid-cols-[minmax(0,807fr)_minmax(0,770fr)] xl:gap-[42px]">
          {/* Diagram */}
          <figure className="min-w-0 rounded-[20px] border border-[#E7ECF3] bg-white p-3 sm:p-4">
            <div className="mb-3 flex flex-col gap-1 border-b border-[#E7ECF3] pb-3 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#6B7280] sm:flex-row sm:justify-between sm:gap-3">
              <span>{data.diagram.figureTitle}</span>
              <span>{data.diagram.figureSubtitle}</span>
            </div>

            <div role="group" aria-label="Highlight a part of the system" className="mb-2.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={!locked} onClick={() => select("all")} className={chipClass(!active)}>
                {data.diagram.allLabel}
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
              <CallRouteDiagram active={active} ariaLabel={data.diagram.ariaLabel} onHover={hover} onSelect={select} />
            </DiagramScroller>

            <CallRouteDiagramLegend items={data.diagram.legend} />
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
