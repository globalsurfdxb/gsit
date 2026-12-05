"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { CoverageSection } from "./types";
import styles from "./CoveragePlan.module.css";

// Sample camera plan: selecting a camera on the plan (or a zone in the list) highlights its coverage.
// The plan SVG marks cameras with .pl-cm[data-z] and coverage cones with .pl-cv[data-z].
export default function CoveragePlan({ data }: { data: CoverageSection }) {
  const [active, setActive] = useState<string | null>(null);
  const planRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    planRef.current?.querySelectorAll<SVGElement>("[data-z]").forEach((el) => {
      el.classList.toggle("is-on", el.getAttribute("data-z") === active);
    });
  }, [active]);

  const toggle = (z: string | null) => z && setActive((cur) => (cur === z ? null : z));
  const camera = (e: MouseEvent | KeyboardEvent) => (e.target as Element).closest(".pl-cm")?.getAttribute("data-z") ?? null;
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const z = camera(e);
    if (z) {
      e.preventDefault();
      toggle(z);
    }
  };

  return (
    <div className="mt-52 grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
      <figure className="m-0 flex flex-col gap-3 overflow-hidden rounded-2xl border-[6px] border-[#f2f2f2] bg-white p-4 shadow-[0_24px_48px_-28px_rgba(17,74,159,0.35)]">
        <figcaption className="flex flex-wrap items-center justify-between gap-2">
          <b className="text-[18px] font-medium text-paragraph">{data.plan.title}</b>
          <span className="rounded-full bg-[#eef5ff] px-2.5 py-1 text-[13px] tracking-[0.04em] text-primary uppercase">{data.plan.badge}</span>
        </figcaption>
        {/* Clicks and keys on the cameras inside the SVG; the zone buttons are the accessible alternative */}
        <div
          ref={planRef}
          onClick={(e) => toggle(camera(e))}
          onKeyDown={onKey}
          className={`${styles.plan} ${active ? styles.on : ""} flex flex-1 items-center rounded-[10px] bg-[#f2f2f9] p-2.5`}
          dangerouslySetInnerHTML={{ __html: data.plan.svg }}
        />
      </figure>
      <div>
        <p className="mb-3 text-[14px] text-paragraph">{data.hint}</p>
        <ol className="m-0 list-none p-0">
          {data.zones.map((z, i) => {
            const n = String(i + 1);
            const on = active === n;
            return (
              <li key={z.title} className={i ? "border-t border-[#efefef]" : ""}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(n)}
                  className={`grid w-full cursor-pointer grid-cols-[42px_1fr] gap-4 rounded-xl p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    on ? "bg-[#eef5ff] shadow-[inset_3px_0_0_#114a9f]" : "hover:bg-[#f8f9fd]"
                  }`}
                >
                  <span aria-hidden="true" className="flex size-[42px] items-center justify-center rounded-lg bg-primary text-[16px] font-medium text-white">
                    {n}
                  </span>
                  <span>
                    <b className="block text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{z.title}</b>
                    <span className="mt-1 block text-[16px] leading-[1.55] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]">
                      <strong className="font-medium text-primary">{z.verb}</strong> {z.text}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
