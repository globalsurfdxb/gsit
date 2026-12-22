"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { TypeTab } from "./types";
import { CAP, CARD_T } from "./ui";

// Hosting types from the web hosting handoff: a row of tabs (name and a short hint), each opening a panel with a blue title,
// text and label / value specs beside an illustration. Every panel is in the HTML for search engines; the tabs only switch
// them. Left / right arrows move between tabs.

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

export default function TypeTabs({ id, label, items, className = "mt-52" }: { id: string; label: string; items: TypeTab[]; className?: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  return (
    <div className={`overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white ${className}`}>
      <div role="tablist" aria-label={label} className="flex overflow-x-auto border-b border-[#e3e8f0] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
              className={`group -mb-px flex min-w-[150px] flex-[1_0_auto] cursor-pointer flex-col items-start gap-1 border-b-2 px-5 py-[18px] text-left transition-colors duration-300 lg:px-7 lg:py-[22px] ${
                on ? "border-primary bg-[linear-gradient(180deg,rgb(17_74_159/0)_0%,rgb(17_74_159/.1)_100%)]" : "border-transparent"
              }`}
            >
              <span className={`text-[17px] font-medium leading-[1.3] tracking-[-0.02em] group-hover:text-primary 3xl:text-[19px] ${on ? "text-primary" : "text-paragraph"}`}>{t.name}</span>
              <span className="text-[14px] leading-[1.3] text-paragraph 3xl:text-[16px]">{t.hint}</span>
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
          className="grid gap-7 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] lg:items-center lg:gap-12 lg:p-9"
        >
          <div>
            <h3 className={`${CARD_T} text-primary`}>{t.title}</h3>
            <p className={`${CAP} mt-3 max-w-[62ch]`}>{t.text}</p>
            <dl className="mt-6 grid border-t border-[#e8e8e8] md:grid-cols-2 md:gap-x-8">
              {t.specs.map((s) => (
                <div key={s.label} className="grid gap-1 border-b border-[#e8e8e8] py-3.5">
                  <dt className="text-[14px] uppercase tracking-[0.04em] text-paragraph">{s.label}</dt>
                  <dd className="text-[16px] font-medium leading-[1.5] text-[#242e37] 3xl:text-[18px]">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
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
