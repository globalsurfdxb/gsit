"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface RangeProduct {
  title: string;
  text: string;
  image: string;
  alt: string;
  href: string;
  caps: string[]; // short spec chips, e.g. "50 users"
}

export interface RangeGroup {
  label?: string; // e.g. "P-Series"; omit for a tab with one group
  chip?: string; // e.g. "Recommended"
  products: RangeProduct[];
  note?: { strong: string; text: string }; // tinted note under the group's cards
}

export interface RangeTab {
  id: string;
  label: string;
  intro?: { strong: string; text: string };
  groups: RangeGroup[];
}

export interface RangeTabsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tabs: RangeTab[];
}

interface Props {
  data: RangeTabsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

function ProductCard({ p }: { p: RangeProduct }) {
  return (
    <article className="group/card relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#c7d9fb] hover:shadow-[0_8px_22px_rgb(17_74_159_/_0.07)]">
      <div className="flex h-[190px] items-center justify-center bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] px-7 py-5">
        <img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-contain mix-blend-multiply" />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
        <h3 className="text-[19px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111] transition-colors duration-200 group-hover/card:text-primary">
          {/* The link covers the whole card */}
          <Link href={p.href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
            {p.title}
          </Link>
        </h3>
        <p className="text-[14px] leading-normal text-paragraph">{p.text}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {p.caps.map((c) => (
            <span key={c} className="rounded-full border border-[#dce5f5] bg-white px-2.5 py-1 text-[12px] font-medium leading-[1.3] text-primary">
              {c}
            </span>
          ))}
        </div>
        <span aria-hidden="true" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary">
          Learn more
          <LucideIcon name="ArrowRight" className="size-4 transition-transform duration-200 group-hover/card:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

// Product range in tabs: one tab per category, each card links to its product page
export default function RangeTabs({ data, variant, subtitleClass }: Props) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : data.tabs.length - 1)) % data.tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <section id="range" className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div role="tablist" aria-label={`${data.tag} categories`} className="mt-52 flex flex-wrap gap-2">
          {data.tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-controls={`panel-${t.id}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`cursor-pointer rounded-full border px-5 py-2 text-[15px] font-medium transition-colors duration-200 ${
                active === i
                  ? "border-primary bg-primary text-white"
                  : "border-[#e6e6e6] bg-white text-paragraph hover:border-[#c9d7f0] hover:text-primary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {data.tabs.map((t, i) => (
          <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== i} className="mt-5">
            {t.intro && (
              <p className="mb-4 text-16 text-paragraph">
                <b className="font-medium text-[#1a2e6e]">{t.intro.strong}</b> {t.intro.text}
              </p>
            )}
            <div className="grid gap-6">
              {t.groups.map((g, gi) => (
                <div key={gi} className="grid gap-3">
                  {g.label && (
                    <p className="flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.06em] text-[#1a2e6e]">
                      {g.label}
                      {g.chip && (
                        <span className="rounded-full border border-[#dde7f8] bg-[#eef4fd] px-2.5 py-0.5 text-[12.5px] font-normal normal-case tracking-normal text-primary">
                          {g.chip}
                        </span>
                      )}
                    </p>
                  )}
                  <div className="grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                    {g.products.map((p) => (
                      <ProductCard key={p.href} p={p} />
                    ))}
                  </div>
                  {g.note && (
                    <p className="rounded-xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-5 py-3.5 text-[14px] leading-[1.65] text-paragraph">
                      <b className="font-medium text-[#1a2e6e]">{g.note.strong}</b> {g.note.text}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
