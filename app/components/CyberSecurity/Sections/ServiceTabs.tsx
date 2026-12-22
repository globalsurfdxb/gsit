"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import ServiceIcon from "./serviceIcons";
import type { ServicesData } from "../data";

interface Props {
  id?: string; // anchor for in-page links, e.g. the banner's "See Our Solutions"
  data: ServicesData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

const NAVY = "text-[#1a2e6e]";

// Core services: category tabs (a column on wide screens, a swipeable row below 1100px) and the selected category's service cards
export default function ServiceTabs({ id, data, variant, subtitleClass }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const num = (i: number) => String(i + 1).padStart(2, "0");

  // Arrow keys move between tabs (up/down in the column, left/right in the row); Home/End jump to the ends
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = data.categories.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid items-start gap-6 min-[1100px]:grid-cols-[minmax(260px,340px)_minmax(0,1fr)] min-[1100px]:gap-12">
          <div
            role="tablist"
            aria-label="Cybersecurity service categories"
            className="-me-4 flex gap-2 overflow-x-auto px-4 pb-1.5 [scrollbar-width:none] snap-x snap-mandatory min-[1100px]:sticky min-[1100px]:top-6 min-[1100px]:mx-0 min-[1100px]:flex-col min-[1100px]:overflow-visible min-[1100px]:px-0 min-[1100px]:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {data.categories.map((c, i) => {
              const on = i === active;
              // The tab is the category's heading (h3); display: contents keeps the button as the row/column item
              return (
                <h3 key={c.id} className="contents">
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`cs-tab-${c.id}`}
                  aria-selected={on}
                  aria-controls={`cs-panel-${c.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`grid flex-none snap-start cursor-pointer grid-cols-[auto_1fr] items-center gap-3.5 rounded-[14px] border px-4 py-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-[1100px]:px-[18px] min-[1100px]:py-4 ${
                    on ? "border-primary bg-primary" : "border-[#d3d3d3] bg-white hover:border-primary"
                  }`}
                >
                  <span className={`hidden text-[14px] tabular-nums transition-colors min-[1100px]:inline ${on ? "text-white" : "text-primary"}`}>{num(i)}</span>
                  <span className={`text-[clamp(17px,1.3vw,20px)] transition-colors ${on ? "text-white" : NAVY}`}>{c.name}</span>
                </button>
                </h3>
              );
            })}
            <p className="hidden px-1 pt-3 text-[14px] leading-normal text-paragraph min-[1100px]:block">
              {data.note.text}{" "}
              <Link href={data.note.href} className="border-b border-current text-primary">
                {data.note.link}
              </Link>{" "}
              {data.note.after}
            </p>
          </div>

          {/* Every panel is in the server HTML (all services and links crawlable); only the active one is shown */}
          {data.categories.map((cat, ci) => (
          <div
            key={cat.id}
            role="tabpanel"
            hidden={ci !== active}
            id={`cs-panel-${cat.id}`}
            aria-labelledby={`cs-tab-${cat.id}`}
            tabIndex={0}
            className="min-w-0 transition-[opacity,translate] duration-[450ms] ease-[cubic-bezier(.25,1,.5,1)] starting:translate-y-2 starting:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 rounded-2xl bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-5 sm:px-7 sm:py-6">
              <div>
                <p className="mb-1.5 text-[13px] uppercase tracking-[0.04em] text-primary">
                  {num(ci)} · {cat.name}
                </p>
                <p className={`text-[clamp(22px,2vw,30px)] font-normal tracking-[-0.02em] ${NAVY}`}>{cat.title}</p>
              </div>
              <p className="max-w-[46ch] text-16 leading-[1.55] text-paragraph">{cat.description}</p>
            </div>

            <div className={`grid gap-5 sm:grid-cols-2 ${cat.services.length === 4 ? "" : "xl:grid-cols-3"}`}>
              {cat.services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="group flex flex-col justify-between gap-6 rounded-2xl border border-[#d3d3d3] bg-white p-6 transition-[border-color,box-shadow,translate] duration-400 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_12px_32px_-18px_rgba(17,74,159,.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-[240px]"
                >
                  <div>
                    <span className="grid size-[52px] place-items-center rounded-xl bg-[#eef5ff] text-primary">
                      <ServiceIcon name={s.icon} className="size-7" />
                    </span>
                    <h4 className="mb-2.5 mt-5 text-[clamp(19px,1.5vw,24px)] font-medium tracking-[-0.03em] text-primary">{s.title}</h4>
                    <p className="text-16 leading-[1.55] text-paragraph">{s.text}</p>
                  </div>
                  <span className={`flex items-center justify-between text-[15px] ${NAVY}`}>
                    {data.linkLabel}
                    <span className="grid size-[42px] place-items-center rounded-xl bg-[#eef5ff] text-primary transition-colors duration-400 group-hover:bg-primary group-hover:text-white">
                      <ArrowRight strokeWidth={1.5} aria-hidden className="size-[22px]" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          ))}
        </div>
      </div>
    </section>
  );
}
