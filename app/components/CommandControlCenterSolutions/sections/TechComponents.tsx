"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

interface Item {
  icon: string; // lucide name or design SVG markup
  title: string;
  text: string;
}

export interface TechComponentsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tabs: {
    title: string;
    image: { src: string; alt: string; contain?: boolean }; // contain: product shot, shown whole on white
    items: Item[];
  }[];
}

// Technical components: tabs, a wide photo for the selected tab, then four icon cards. Inactive tab panels stay in the
// server HTML (hidden), so every component is indexable; only the selected tab's photo is shown.
export default function TechComponents({ data }: { data: TechComponentsData }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + data.tabs.length) % data.tabs.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="components" className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" />

        <div
          role="tablist"
          aria-label="Technical components"
          className="-ml-1 mt-52 flex gap-2 overflow-x-auto pb-1 pl-1 [scrollbar-width:none] md:ml-0 md:flex-wrap md:gap-4 md:overflow-visible md:pb-0 md:pl-0 [&::-webkit-scrollbar]:hidden"
        >
          {data.tabs.map((t, i) => (
            <button
              key={t.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tc-tab-${i}`}
              aria-controls={`tc-panel-${i}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 py-2.5 text-18 font-medium leading-[1.25] tracking-[-0.03em] transition-colors duration-200 lg:px-8 lg:py-4 lg:text-24 ${
                active === i
                  ? "border-primary bg-primary text-white"
                  : "border-[#D3D3D3] bg-white text-paragraph hover:border-primary/75 hover:bg-primary/75 hover:text-white"
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        {data.tabs.map((t, i) => (
          <div key={t.title} id={`tc-panel-${i}`} role="tabpanel" aria-labelledby={`tc-tab-${i}`} hidden={active !== i} className="mt-8 lg:mt-52">
            <div
              className={`relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-[21/7] ${
                t.image.contain ? "border border-[#F0F1F4] bg-white" : "bg-[#F6F6F6]"
              }`}
            >
              <Image
                src={t.image.src}
                alt={t.image.alt}
                fill
                sizes="(min-width: 1536px) 1500px, 100vw"
                className={t.image.contain ? "object-contain" : "object-cover object-[center_40%]"}
              />
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4 2xl:gap-[30px]">
              {t.items.map((c) => (
                <div
                  key={c.title}
                  className="group flex flex-col rounded-2xl bg-[#F6F6F6] p-4 transition-[background,box-shadow] duration-300 hover:bg-white hover:shadow-[inset_0_0_0_1px_#114A9F] md:p-7"
                >
                  <span className="mb-3.5 grid size-[42px] place-items-center rounded-[10px] bg-[#EEF5FF] text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white md:mb-[22px] md:size-16 md:rounded-xl">
                    <LucideIcon name={c.icon} className="size-[22px] md:size-[30px]" strokeWidth={1.6} />
                  </span>
                  <h3 className="mb-2.5 text-[17px] font-medium leading-[1.33] tracking-[-0.03em] text-paragraph transition-colors duration-300 group-hover:text-primary md:mb-4 md:text-[20px] 2xl:text-24">
                    {c.title}
                  </h3>
                  <hr className="mb-2.5 border-[#D3D3D3] transition-colors duration-300 group-hover:border-primary md:mb-4" />
                  <p className="text-[14px] leading-[1.45] text-paragraph md:text-18">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
