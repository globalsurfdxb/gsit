"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import CustomButton from "@/app/components/common/CustomButton";

export interface CoverageTab {
  icon: string; // lucide-react icon name
  title: string;
  text: string; // one line under the title, repeated at the top of the panel
  items: { title: string; text: string }[]; // numbered services shown in the panel
}

export interface CoverageTabsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tabs: CoverageTab[];
  equipment?: { title: string; text: string; items: string[] }; // tinted band listing the equipment covered
  note?: { strong: string; text: string; button?: { text: string; shortText?: string; href: string } }; // scope band at the bottom
}

interface Props {
  data: CoverageTabsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// What an AMC covers: service tabs on the left, the selected tab's numbered services on the right,
// then the equipment covered and a scope note
export default function CoverageTabs({ data, variant, subtitleClass }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const tab = data.tabs[active];

  // Up/down (and left/right) arrows move between tabs, Home/End jump to the ends
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = data.tabs.length - 1;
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
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-12">
          <div role="tablist" aria-orientation="vertical" aria-label={data.tag} className="flex flex-col">
            {data.tabs.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`cursor-pointer group flex items-start gap-6 border-b py-6 text-left transition-colors first:pt-0 ${on ? "border-primary" : "border-[#d3d3d3] hover:border-[#9aa5b8]"}`}
                >
                  <span
                    className={`grid size-[46px] flex-none place-items-center rounded-lg transition-colors ${on ? "bg-primary text-white" : "bg-[#f3f6fb] text-paragraph/60 group-hover:text-primary"}`}
                  >
                    <LucideIcon name={t.icon} className="size-5.5" strokeWidth={1} />
                  </span>
                  <span className="grid gap-2 pt-1">
                    <span className={`text-24 font-normal leading-[1.3] tracking-[-0.02em] transition-colors ${on ? "text-primary" : "text-[#4a4a4a] group-hover:text-primary"}`}>{t.title}</span>
                    <span className={`text-18 transition-colors ${on ? "text-paragraph" : "text-paragraph/60"}`}>{t.text}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${active}`}
            className="min-w-0 self-stretch rounded-2xl bg-[#f1f4fb] p-6 lg:p-7"
          >
            <div className="grid gap-2 border-b border-[#d3d3d3] pb-6">
              <h3 className="text-24 font-normal leading-[1.3] tracking-[-0.02em] text-primary">{tab.title}</h3>
              <p className="text-18 text-paragraph">{tab.text}</p>
            </div>
            {tab.items.length > 0 && (
              <ol className="mt-7 grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {tab.items.map((it, i) => (
                  <li key={it.title} className="flex min-w-0 flex-col">
                    <span aria-hidden="true" className="text-[clamp(44px,3.4vw,64px)] font-medium leading-none tracking-[-0.02em] text-[#dbe6f2]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h4 className="mt-5 text-18 text-[#4a4a4a]">{it.title}</h4>
                    <p className="mt-3 text-18 text-primary">{it.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>

        {data.equipment && (
          <div className="mt-52 rounded-2xl bg-bgF5F9FC p-4 lg:p-6">
            <h3 className="text-24 font-normal tracking-[-0.02em] text-primary">{data.equipment.title}</h3>
            <p className="mt-4 text-18 text-paragraph">{data.equipment.text}</p>
            <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {data.equipment.items.map((item) => (
                <li key={item} className="grid gap-5">
                  <span aria-hidden="true" className="block h-0.5 w-8 bg-primary" />
                  <span className="text-18 text-[#4a4a4a]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.note && (
          <div className="mt-52 flex flex-col items-start gap-5 rounded-2xl bg-bgF5F9FC  p-4 md:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <p className="max-w-[80ch] text-18 text-paragraph">
              <b className="font-medium text-primary">{data.note.strong}</b> {data.note.text}
            </p>
            {data.note.button && (
              <div className="w-full lg:w-auto lg:shrink-0">
                <CustomButton text={data.note.button.text} shortText={data.note.button.shortText} icon="ArrowRight" bgButton="bg-primary" dark href={data.note.button.href} className="shrink-0" />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
