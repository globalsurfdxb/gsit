"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import SignalFlow from "./SignalFlow";

interface Item {
  img: string;
  alt: string;
  title: string;
  text: string;
}

export interface ComponentTabsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tabs: { title: string; items: Item[] }[];
  wiring: {
    title: string;
    text: string;
    verbs: { title: string; text: string }[];
    flowLabel: string;
  };
}

// Technical components: four tabs of photo cards, then "How a Crisis Room Is Wired" with the signal flow diagram.
// Inactive tab panels stay in the server HTML (hidden), so every component is indexable.
export default function ComponentTabs({ data }: { data: ComponentTabsData }) {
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

        <div role="tablist" aria-label="Technical components" className="mt-52 flex flex-wrap gap-2 md:gap-4">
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
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-18 font-medium leading-[1.25] tracking-[-0.03em] transition-colors duration-200 lg:px-8 lg:py-4 lg:text-24 ${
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
          <div
            key={t.title}
            id={`tc-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`tc-tab-${i}`}
            hidden={active !== i}
            className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-52 lg:grid-cols-4 2xl:gap-[30px]"
          >
            {t.items.map((c) => (
              <div
                key={c.title}
                className="group flex flex-col overflow-hidden rounded-2xl bg-[#F6F6F6] transition-[background,box-shadow] duration-300 hover:bg-white hover:shadow-[0_0_0_1px_#114A9F]"
              >
                <div className="relative mb-[22px] aspect-[4/3] overflow-hidden bg-[#F6F6F6]">
                  <Image
                    src={c.img}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
                <h3 className="mb-3.5 px-6 text-[20px] font-medium leading-[1.33] tracking-[-0.03em] text-paragraph transition-colors duration-300 group-hover:text-primary 2xl:text-24">
                  {c.title}
                </h3>
                <hr className="mx-6 mb-3.5 border-[#D3D3D3] transition-colors duration-300 group-hover:border-primary" />
                <p className="px-6 pb-[26px] text-18 text-paragraph">{c.text}</p>
              </div>
            ))}
          </div>
        ))}

        <div id="wiring" className="mt-12 grid items-center gap-8 border-t border-[#D3D3D3] pt-9 lg:mt-16 lg:grid-cols-[1fr_1.35fr] lg:gap-12 lg:pt-12 [&>*]:min-w-0">
          <div>
            <h3 className="mb-4 text-[clamp(26px,2.4vw,34px)] font-normal leading-[1.25] tracking-[-0.01em] text-primary">{data.wiring.title}</h3>
            <p className="text-18 text-paragraph">{data.wiring.text}</p>
            <dl className="mt-7">
              {data.wiring.verbs.map((v) => (
                <div key={v.title} className="grid gap-1 border-t border-[#D3D3D3] py-4 md:grid-cols-[120px_1fr] md:gap-4">
                  <dt className="text-[20px] font-medium tracking-[-0.03em] text-primary">{v.title}</dt>
                  <dd className="text-[17px] text-paragraph">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div tabIndex={0} role="region" aria-label="Crisis room signal flow diagram" className="overflow-x-auto rounded-2xl bg-[#F6F4F2] p-6">
            <p className="mb-2.5 text-[14px] uppercase tracking-[0.06em] text-paragraph">{keepCaseWords(data.wiring.flowLabel)}</p>
            <SignalFlow />
          </div>
        </div>
      </div>
    </section>
  );
}
