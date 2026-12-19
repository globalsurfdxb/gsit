"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

interface SolutionItem {
  icon: string;
  title: string;
  description: string;
  href: string;
  category: string;
}

interface SolutionTabsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  offerData: SolutionItem[];
}

interface SolutionTabsProps {
  data: SolutionTabsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
}

// Capsule tabs (one per category) over a card grid. Every panel stays in the
// HTML for search engines; the tabs only toggle which one is visible.
export default function SolutionTabs({ data, variant = "subtitle" }: SolutionTabsProps) {
  const categories = [...new Set(data.offerData.map((item) => item.category))];
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + categories.length) % categories.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section className="bg-white rounded-2xl py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} />

        <div role="tablist" aria-label="Solution categories" className="mt-52 flex flex-wrap gap-2.5 lg:gap-3">
          {categories.map((cat, i) => {
            const on = i === active;
            return (
              <button
                key={cat}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`sol-tab-${slug(cat)}`}
                aria-controls={`sol-panel-${slug(cat)}`}
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`inline-flex items-center rounded-full border px-[22px] py-[11px] text-[15px] leading-[1.3] transition-colors duration-300 lg:px-7 lg:py-3.5 lg:text-18 ${
                  on
                    ? "border-primary bg-primary font-medium text-white"
                    : "border-[#e3e3e3] bg-white text-paragraph hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {categories.map((cat, i) => {
          const items = data.offerData.filter((item) => item.category === cat);
          return (
            <div
              key={cat}
              role="tabpanel"
              id={`sol-panel-${slug(cat)}`}
              aria-labelledby={`sol-tab-${slug(cat)}`}
              hidden={i !== active}
              className="pt-6 lg:pt-8"
            >
              <div
                className={`grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:gap-[30px] ${
                  items.length === 2 ? "xl:grid-cols-2" : "xl:grid-cols-3"
                }`}
              >
                {items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href || "#"}
                    className="group flex min-h-[260px] flex-col justify-between gap-4 rounded-2xl border border-[#e3e3e3] bg-white p-5 transition-colors duration-500 hover:border-primary hover:bg-primary focus-visible:border-primary focus-visible:bg-primary lg:gap-2 lg:p-6 2xl:gap-6"
                  >
                    <div>
                      <h3 className="mb-4 text-20 font-normal leading-[1.4] tracking-[-0.035em] text-primary transition-colors duration-500 group-hover:text-white group-focus-visible:text-white lg:text-24 lg:leading-[1.5]">
                        {item.title}
                      </h3>
                      <p className="text-base leading-[1.55] text-paragraph transition-colors duration-500 group-hover:text-white/80 group-focus-visible:text-white/80 3xl:text-18 3xl:leading-[1.5]">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex size-[42px] items-center text-primary transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
                        <LucideIcon name={item.icon} className="size-6 2xl:size-8" />
                      </span>
                      <span className="flex size-[42px] items-center justify-center rounded-xl bg-[#EDF3FA] text-primary 2xl:size-[58px]">
                        <ArrowUpRight className="size-6 2xl:size-8" strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
