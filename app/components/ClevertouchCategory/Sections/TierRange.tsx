"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { useLenis } from "@/app/components/common/Layout/LenisProvider";

export interface TierProduct {
  name: string;
  href: string;
  image: string;
  alt: string;
  specs: string[]; // chips under the name, e.g. "65, 75 & 86 in"
  text: string;
}

export interface TierRangeData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tiers: { id: string; tab: string; title: string; text: string; products: TierProduct[] }[];
  tabs?: boolean; // optional: real tabs that show one group at a time (OneScreen category), in place of jump links that follow the scroll
}

// Product range grouped by tier. The tabs jump to each group and follow the scroll position.
export default function TierRange({ data }: { data: TierRangeData }) {
  const [active, setActive] = useState(data.tiers[0].id);
  const groupRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { scrollTo } = useLenis();

  // Highlight the last group whose top has passed 35% of the viewport
  useEffect(() => {
    if (data.tabs) return;
    let raf = 0;
    const spy = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = data.tiers[0].id;
      for (const t of data.tiers) {
        const el = groupRefs.current[t.id];
        if (el && el.getBoundingClientRect().top - line <= 0) cur = t.id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(spy);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [data.tiers, data.tabs]);

  // Tabs: a link ending in #tier-<id> (e.g. from the partner page) opens that tab and scrolls to the section
  useEffect(() => {
    if (!data.tabs) return;
    const open = () => {
      const id = window.location.hash.replace(/^#tier-/, "");
      if (!data.tiers.some((t) => t.id === id)) return;
      setActive(id);
      requestAnimationFrame(() => {
        const sec = document.getElementById("range");
        if (sec) scrollTo(sec, { offset: -20 });
      });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [data.tabs, data.tiers, scrollTo]);

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (data.tabs) {
      setActive(id);
      return;
    }
    const el = groupRefs.current[id];
    if (!el) return;
    setActive(id);
    scrollTo(el, { offset: -90 });
  };

  return (
    <section id="range" className="bg-white py-82 rounded-2xl scroll-mt-4">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[56ch]" />

        {/* Tier tabs, kept in view while scrolling the groups */}
        <nav
          aria-label="Display tiers"
          className={`${data.tabs ? "" : "sticky top-0"} z-10 -mx-1 mt-6 flex gap-2 overflow-x-auto bg-white px-1 py-3 scrollbar-hide lg:mt-8`}
        >
          {data.tiers.map((t) => {
            const on = t.id === active;
            return (
              <a
                key={t.id}
                href={`#tier-${t.id}`}
                aria-current={on ? "true" : undefined}
                onClick={(e) => jump(e, t.id)}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-16 transition-colors lg:px-5 ${
                  on
                    ? "border-primary bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] text-white"
                    : "border-[#D3D3D3] bg-white text-paragraph hover:border-primary hover:text-primary"
                }`}
              >
                {t.tab}
              </a>
            );
          })}
        </nav>

        <div className="mt-6 grid gap-10 lg:mt-8 lg:gap-14">
          {data.tiers.map((t) => (
            <div
              key={t.id}
              id={`tier-${t.id}`}
              ref={(el) => {
                groupRefs.current[t.id] = el;
              }}
              hidden={data.tabs ? t.id !== active : undefined}
              className="scroll-mt-24"
            >
              <div className="mb-5 flex flex-col gap-2 lg:mb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <h3 className="text-24 font-medium tracking-[-3%] text-primary">{t.title}</h3>
                {t.text && <p className="max-w-[60ch] text-16 text-paragraph lg:text-right">{t.text}</p>}
              </div>

              <div className={`grid gap-3 md:grid-cols-2 ${t.products.length >= 3 ? "xl:grid-cols-3" : ""}`}>
                {t.products.map((p) => (
                  <Link
                    key={p.name}
                    href={p.href}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-colors duration-300 hover:border-[#c7d9fb]"
                  >
                    <div className="aspect-[720/435] border-b border-[#efefef] bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff]">
                      <img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-contain" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5 lg:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{p.name}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.4}
                          className="mt-0.5 size-5 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {p.specs.map((s) => (
                          <span key={s} className="rounded-full bg-[#eef5ff] px-3 py-1 text-[13px] text-primary">
                            {s}
                          </span>
                        ))}
                      </div>
                      <p className="text-16 text-paragraph">{p.text}</p>
                    </div>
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
