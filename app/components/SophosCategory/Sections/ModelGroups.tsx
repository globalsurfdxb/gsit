"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { useLenis } from "@/app/components/common/Layout/LenisProvider";

export interface SophosModel {
  href: string;
  image: { src: string; alt: string };
  title: string;
  tagline: string; // blue line under the name, e.g. "2 Gbps threat protection"
  cap?: string; // small pill before the text, e.g. "2.5 GE" (switches)
  text: string;
}

export interface ModelGroup {
  id: string; // anchor, e.g. "fam-desktop"
  label: string; // jump tab label
  title: string;
  text: string;
  columns: 2 | 3 | 4;
  models: SophosModel[];
}

export interface ModelGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  groups: ModelGroup[];
}

const cols = {
  2: "min-[621px]:grid-cols-2",
  3: "min-[621px]:grid-cols-2 min-[1101px]:grid-cols-3",
  4: "min-[621px]:grid-cols-2 min-[1101px]:grid-cols-4",
};

// Product cards in titled groups. With more than one group, a row of jump tabs stays under the site header
// and marks the group being read.
export default function ModelGroups({ data, id = "models" }: { data: ModelGroupsData; id?: string }) {
  const { scrollTo } = useLenis();
  const [current, setCurrent] = useState(data.groups[0]?.id);
  const [top, setTop] = useState(16);
  const lock = useRef(0);
  const tabs = data.groups.length > 1;

  useEffect(() => {
    if (!tabs) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // keep the tabs just below the site header, which slides away when scrolling down
      const header = document.querySelector("header");
      setTop(Math.max(16, Math.round((header?.getBoundingClientRect().bottom ?? 0) + 2)));
      if (lock.current) return; // a tab was just clicked: keep its highlight while the page scrolls there
      const off = Math.max(innerHeight * 0.35, 240);
      let cur = data.groups[0].id;
      for (const g of data.groups) {
        const el = document.getElementById(g.id);
        if (el && el.getBoundingClientRect().top - off <= 0) cur = g.id;
      }
      setCurrent(cur);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // the header animates for half a second after it shows or hides, so follow it for a while after each scroll
    let follow = 0;
    const onScrollFollow = () => {
      onScroll();
      clearInterval(follow);
      let n = 0;
      follow = window.setInterval(() => {
        onScroll();
        if (++n > 12) clearInterval(follow);
      }, 50);
    };
    update();
    addEventListener("scroll", onScrollFollow, { passive: true });
    return () => {
      removeEventListener("scroll", onScrollFollow);
      clearInterval(follow);
      cancelAnimationFrame(frame);
    };
  }, [tabs, data.groups]);

  const jump = (e: React.MouseEvent, groupId: string) => {
    const el = document.getElementById(groupId);
    if (!el) return;
    e.preventDefault();
    setCurrent(groupId);
    clearTimeout(lock.current);
    lock.current = window.setTimeout(() => (lock.current = 0), 900);
    scrollTo(el, { offset: -88 });
    history.replaceState(null, "", `#${groupId}`);
  };

  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />

        {tabs && (
          <div className="sticky z-[5] -mx-2 mt-[24px] bg-white px-2 pb-3 pt-2" style={{ top }}>
            <nav aria-label="Model groups" className="flex gap-2 overflow-x-auto pb-0.5">
              {data.groups.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  onClick={(e) => jump(e, g.id)}
                  aria-current={current === g.id ? "true" : undefined}
                  className="flex-none rounded-3xl border border-[#ebf2fd] bg-[#eef5ff] px-3.5 py-1.5 text-[14px] leading-[21px] text-primary transition-colors duration-200 aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-white"
                >
                  {g.label}
                </a>
              ))}
            </nav>
          </div>
        )}

        <div className={tabs ? "" : "mt-52"}>
          {data.groups.map((g, gi) => (
            <div key={g.id} id={g.id} className={`scroll-mt-[72px] ${gi === 0 ? (tabs ? "mt-6" : "") : "mt-10"}`}>
              <div className="mb-[18px] border-b border-[#eef0f3] pb-3.5">
                <h3 className="text-[22px] font-medium tracking-[-0.03em] text-[#111]">{g.title}</h3>
                <p className="mt-1.5 text-16 !leading-[1.45] text-paragraph">{g.text}</p>
              </div>
              <div className={`grid gap-4 ${cols[g.columns]}`}>
                {g.models.map((m) => (
                  <Link
                    key={m.href}
                    href={m.href}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white transition-colors duration-300 hover:border-primary/40"
                  >
                    <div className="grid aspect-[720/472] place-items-center border-b border-[#e5e5e5] bg-[#e3e6ea]">
                      <img src={m.image.src} alt={m.image.alt} width={825} height={540} loading="lazy" className="block size-full object-contain" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="flex items-start justify-between gap-2.5 text-[19px] font-medium leading-[1.3] tracking-[-0.01em] text-[#1a1a1a]">
                        <span>
                          {m.title}
                          <span className="mt-1 block text-[14.5px] font-normal tracking-normal text-primary">{m.tagline}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-grid size-7 flex-none place-items-center rounded-full bg-[#eef5ff] text-[15px] text-primary transition-transform duration-200 group-hover:translate-x-[3px]"
                        >
                          →
                        </span>
                      </h3>
                      <p className="mt-2.5 line-clamp-2 min-h-[3.1em] max-w-[248px] text-[14.5px] leading-[1.55] text-paragraph">
                        {m.cap && (
                          <span className="mr-1 inline-block whitespace-nowrap rounded-3xl border border-[#d7e6fb] bg-[#eef5ff] px-2.5 py-0.5 text-[12.5px] leading-[18px] text-primary">
                            {m.cap}
                          </span>
                        )}
                        {m.text}
                      </p>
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
