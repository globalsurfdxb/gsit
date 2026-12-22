"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TypeTab } from "./types";
import { CAP, CARD_T } from "./ui";

// Hosting types from the web hosting handoff: a row of tabs (name and a short hint), each opening a panel with a blue title,
// text and label / value specs beside an illustration. Every panel is in the HTML for search engines; the tabs only switch
// them. Left / right arrows move between tabs.
// plain (interactive display screen sizes): no outer box; each panel has a kicker, a larger title, a ruled label / value line
// and a photo. initial: the tab open on load.
// Below 1024px, where the tabs scroll sideways, prev / next arrows above the row (with a "3 / 6" count) open the
// previous or next tab, and the open tab is scrolled into view, so it is clear there are more tabs.

const caption = (y: number, text: string) => (
  <text x="160" y={y} textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="12" fill="#525252">
    {text}
  </text>
);

export const TYPE_ART: Record<string, ReactNode> = {
  shared: (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <rect x="40" y="20" width="240" height="160" rx="14" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5" />
      <rect x="56" y="36" width="96" height="60" rx="8" fill="#114a9f" />
      <rect x="160" y="36" width="104" height="60" rx="8" fill="#4578ff" opacity=".8" />
      <rect x="56" y="104" width="64" height="60" rx="8" fill="#1a3fa0" opacity=".75" />
      <rect x="128" y="104" width="136" height="60" rx="8" fill="#c7d9fb" />
      {caption(196, "One server, many sites")}
    </svg>
  ),
  vps: (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <rect x="40" y="20" width="240" height="160" rx="14" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5" />
      <g stroke="#114a9f" strokeWidth="1.5" strokeDasharray="4 4" fill="#eef5ff">
        <rect x="56" y="36" width="64" height="128" rx="8" />
        <rect x="128" y="36" width="64" height="128" rx="8" />
        <rect x="200" y="36" width="64" height="128" rx="8" />
      </g>
      <rect x="136" y="44" width="48" height="112" rx="6" fill="#114a9f" />
      {caption(196, "Isolated share of one server")}
    </svg>
  ),
  dedicated: (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <defs>
        <linearGradient id="type-art-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a2e6e" />
          <stop offset="1" stopColor="#4578ff" />
        </linearGradient>
      </defs>
      <rect x="40" y="20" width="240" height="160" rx="14" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5" />
      <rect x="56" y="36" width="208" height="128" rx="10" fill="url(#type-art-dark)" />
      <g fill="#fff">
        <rect x="76" y="58" width="96" height="10" rx="5" opacity=".85" />
        <rect x="76" y="78" width="64" height="8" rx="4" opacity=".5" />
        <circle cx="236" cy="62" r="6" fill="#7cf0a4" />
      </g>
      {caption(196, "One server, one business")}
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <path d="M96 150h136a34 34 0 0 0 4-68 46 46 0 0 0-88-12 36 36 0 0 0-52 80z" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5" />
      <rect x="104" y="98" width="34" height="40" rx="6" fill="#114a9f" />
      <rect x="146" y="88" width="34" height="50" rx="6" fill="#4578ff" />
      <rect x="188" y="98" width="34" height="40" rx="6" fill="#1a3fa0" opacity=".8" />
      <path d="M240 60v-24m0 0-8 8m8-8 8 8" stroke="#0a7a1e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {caption(186, "Pooled servers that scale")}
    </svg>
  ),
};

interface Props {
  id: string;
  label: string;
  items: TypeTab[];
  plain?: boolean;
  initial?: number;
  className?: string;
}

export default function TypeTabs({ id, label, items, plain, initial = 0, className = "mt-52" }: Props) {
  const [active, setActive] = useState(initial);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const row = useRef<HTMLDivElement>(null);
  // keep the open tab in view inside the row (horizontal only, the page does not move)
  useEffect(() => {
    const el = row.current;
    const tab = tabs.current[active];
    if (!el || !tab || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const go = (dir: 1 | -1) => setActive((n) => Math.min(items.length - 1, Math.max(0, n + dir)));
  const arrow =
    "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#c7d9fb] bg-white text-primary transition-colors hover:bg-primary hover:text-white disabled:cursor-default disabled:border-[#e3e8f0] disabled:text-[#b8c2d1] disabled:hover:bg-white";
  return (
    <div className={`${plain ? "" : "overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white"} ${className}`}>
      <div className={`flex items-center justify-between gap-3 lg:hidden ${plain ? "mb-3" : "px-5 pt-4"}`}>
        <p className="text-[14px] leading-[1.3] text-paragraph" aria-hidden="true">
          <span className="text-primary">{active + 1}</span> / {items.length}
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous tab" onClick={() => go(-1)} disabled={active === 0} className={arrow}>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next tab" onClick={() => go(1)} disabled={active === items.length - 1} className={arrow}>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={row} role="tablist" aria-label={label} className="relative flex overflow-x-auto border-b border-[#e3e8f0] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel-${i}`}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group -mb-px flex flex-[1_0_auto] cursor-pointer flex-col items-start border-b-2 text-left transition-colors duration-300 ${
                plain ? "min-w-[170px] gap-1.5 px-4 py-[18px] lg:min-w-[200px]" : "min-w-[150px] gap-1 px-5 py-[18px] lg:px-7 lg:py-[22px]"
              } ${
                on ? "border-primary bg-[linear-gradient(180deg,rgb(17_74_159/0)_0%,rgb(17_74_159/.1)_100%)]" : "border-transparent"
              }`}
            >
              <span className={`text-[17px] leading-[1.3] group-hover:text-primary ${plain ? "" : "font-medium tracking-[-0.02em] 3xl:text-[19px]"} ${on ? "text-primary" : "text-paragraph"}`}>{t.name}</span>
              <span className={`leading-[1.3] text-paragraph ${plain ? "text-[16px]" : "text-[14px] 3xl:text-[16px]"}`}>{t.hint}</span>
            </button>
          );
        })}
      </div>
      {items.map((t, i) => (
        <div
          key={t.name}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className={
            plain
              ? "grid items-center gap-6 pt-6 lg:grid-cols-2 lg:gap-12 2xl:grid-cols-[minmax(0,1fr)_minmax(0,823px)] 3xl:gap-[82px]"
              : "grid gap-7 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] lg:items-center lg:gap-12 lg:p-9"
          }
        >
          <div>
            {t.kicker && <p className="text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">{t.kicker}</p>}
            <h3
              className={
                plain
                  ? "mt-4 text-[20px] font-normal leading-[1.3] tracking-[-0.02em] text-primary lg:text-[24px] lg:leading-[1.094] 3xl:text-[32px]"
                  : `${CARD_T} text-primary`
              }
            >
              {t.title}
            </h3>
            <p className={`${CAP} mt-3 ${plain ? "max-w-[63ch] lg:mt-4" : "max-w-[62ch]"}`}>{t.text}</p>
            {t.rule && (
              <div className="mt-5 border-l-2 border-primary pl-4 text-[16px] leading-[1.625] lg:mt-6 3xl:text-[18px]">
                <p className="text-paragraph">{t.rule.label}</p>
                <p className="mt-1 text-primary">{t.rule.text}</p>
              </div>
            )}
            {t.specs && (
            <dl className="mt-6 grid border-t border-[#e8e8e8] md:grid-cols-2 md:gap-x-8">
              {t.specs.map((s) => (
                <div key={s.label} className="grid gap-1 border-b border-[#e8e8e8] py-3.5">
                  <dt className="text-[14px] uppercase tracking-[0.04em] text-paragraph">{s.label}</dt>
                  <dd className="text-[16px] font-medium leading-[1.5] text-[#242e37] 3xl:text-[18px]">{s.text}</dd>
                </div>
              ))}
            </dl>
            )}
          </div>
          {t.image && (
            <div className="overflow-hidden rounded-2xl bg-[#f2f2f9]">
              <img
                src={t.image.src}
                alt={t.image.alt}
                width={t.image.width}
                height={t.image.height}
                loading="lazy"
                className="block aspect-[1200/719] h-full w-full object-cover"
              />
            </div>
          )}
          {t.art && TYPE_ART[t.art] && (
            <div className="flex min-h-[220px] items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#f2f2f9,#f3f6ff)] p-6 [&>svg]:h-auto [&>svg]:w-full [&>svg]:max-w-[360px]">
              {TYPE_ART[t.art]}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
