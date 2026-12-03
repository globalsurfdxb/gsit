"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { useLenis, type LenisContextType } from "@/app/components/common/Layout/LenisProvider";

export interface RangeProduct {
  name: string; // e.g. "Pro XG 24 PoE"
  href?: string; // product or category page; without one the card shows only "Ask about it"
  type: string; // blue line under the name, e.g. "24-port Layer 3 PoE+ switch"
  text: string;
  caps: string[]; // small chips, e.g. ["Layer 3", "120 W PoE"]
  image: string;
  alt: string;
  enquireHref: string; // enquiryHref() link that opens the quote form with this model
}

export interface RangeGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tabsLabel: string; // e.g. "Switch series"; a single family shows no tabs (and no group heading when its title is empty)
  families: { id: string; title: string; text: string; cols: 3 | 4; products: RangeProduct[] }[];
}

interface Props {
  data: RangeGroupsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  id?: string;
}

// Full literal class strings so Tailwind picks them up
const grid = { 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" };

// Product range grouped by family, with sticky jump tabs that follow the scroll (Ubiquiti category pages)
export default function RangeGroups({ data, variant = "defaultBorder", subtitleClass, id = "range" }: Props) {
  const { scrollTo }: LenisContextType = useLenis();
  const [current, setCurrent] = useState(data.families[0]?.id);
  const groups = useRef<Record<string, HTMLDivElement | null>>({});

  // The tab of the last family whose top has passed 35% of the viewport
  useEffect(() => {
    let raf = 0;
    const spy = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = data.families[0]?.id;
      for (const f of data.families) {
        const el = groups.current[f.id];
        if (el && el.getBoundingClientRect().top - line <= 0) cur = f.id;
      }
      setCurrent(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(spy);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [data.families]);

  const jump = (fid: string) => {
    const el = groups.current[fid];
    if (!el) return;
    setCurrent(fid);
    scrollTo(el, { offset: -96 });
  };

  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {data.families.length > 1 && (
        <nav
          aria-label={data.tabsLabel}
          className="sticky top-4 z-10 -mx-2 mt-6 mb-8 flex flex-nowrap gap-2 overflow-x-auto bg-white px-2 py-2 scrollbar-hide lg:mt-8 lg:mb-10 lg:flex-wrap"
        >
          {data.families.map((f) => (
            <a
              key={f.id}
              href={`#fam-${f.id}`}
              aria-current={current === f.id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                jump(f.id);
              }}
              className={`shrink-0 rounded-full border px-5 py-2 text-[15px] font-medium transition-colors ${
                current === f.id ? "border-primary bg-primary text-white" : "border-[#e6e6e6] bg-white text-paragraph hover:border-[#c9d7f0] hover:text-primary"
              }`}
            >
              {f.title}
            </a>
          ))}
        </nav>
        )}

        <div className={`grid gap-11 ${data.families.length > 1 ? "" : "mt-52"}`}>
          {data.families.map((f) => (
            <div
              key={f.id}
              id={`fam-${f.id}`}
              ref={(el) => {
                groups.current[f.id] = el;
              }}
              className="scroll-mt-28"
            >
              {f.title && (
                <div className="mb-[18px] border-b border-[#eef0f3] pb-3.5">
                  <h3 className="text-24 font-medium tracking-[-0.02em] text-[#111]">{f.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-paragraph">{f.text}</p>
                </div>
              )}
              <div className={`grid gap-3.5 ${grid[f.cols]}`}>
                {f.products.map((p) => (
                  <article
                    key={p.name}
                    className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#e6e6e6] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#c9d7f0] hover:shadow-[0_8px_22px_rgba(17,74,159,0.07)]"
                  >
                    <div className={`relative ${f.cols === 3 ? "h-[210px]" : "h-[170px]"} bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]`}>
                      <Image
                        src={p.image}
                        alt={p.alt}
                        fill
                        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-contain px-[30px] py-[22px] drop-shadow-[0_6px_10px_rgba(17,34,80,0.07)]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-5 pb-[18px] pt-4">
                      <h4 className="text-18 font-medium leading-[1.3] text-[#111]">
                        {p.href ? (
                          <Link href={p.href} className="transition-colors hover:text-primary">
                            {p.name}
                          </Link>
                        ) : (
                          p.name
                        )}
                      </h4>
                      <p className="mt-1 text-[13.5px] text-primary">{p.type}</p>
                      <p className="mt-2 mb-3.5 text-14 font-light leading-[1.55] text-paragraph">{p.text}</p>
                      <div className="mt-auto flex flex-wrap gap-[5px]">
                        {p.caps.map((c) => (
                          <span
                            key={c}
                            className="whitespace-nowrap rounded-full border border-[#dce5f5] bg-white px-[9px] py-1 text-[11.5px] font-medium leading-[1.35] text-primary"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3.5 flex flex-wrap gap-2 border-t border-[#eef0f3] pt-3.5">
                        {p.href && (
                        <Link
                          href={p.href}
                          aria-label={`Learn more about the ${p.name}`}
                          className="group inline-flex items-center gap-2 rounded-full border border-primary px-4 py-[9px] text-14 text-primary transition-colors hover:bg-[#f3f6ff]"
                        >
                          Learn more
                          <ArrowRight strokeWidth={1.5} className="size-[15px] transition-transform duration-300 group-hover:translate-x-[3px]" aria-hidden />
                        </Link>
                        )}
                        <a
                          href={p.enquireHref}
                          className="inline-flex items-center rounded-full border border-primary bg-primary px-4 py-[9px] text-14 text-white transition-colors hover:bg-[#152d7a]"
                        >
                          Ask about it
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
