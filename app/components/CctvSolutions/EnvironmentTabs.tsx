"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface EnvironmentItem {
  id: string;
  tab: string; // tab title, e.g. "Retail stores"
  tabSub: string; // grey line under the tab title
  label: string; // small line above the panel title
  title: string;
  description: string;
  points: string[];
  cameras: string[];
  note: string;
  button: { text: string; href: string };
  image: string;
  imageAlt: string;
}

export interface EnvironmentData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: EnvironmentItem[];
  footer: { text: string; link: { text: string; href: string }; after: string };
}

// "Solutions by environment": one tab per site type, each showing what we cover,
// the cameras we typically use and a link to the full solution.
export default function EnvironmentTabs({ data }: { data: EnvironmentData }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = data.items[active];
  const last = data.items.length - 1;

  const select = (i: number, focus = false) => {
    setActive(i);
    const btn = tabRefs.current[i];
    btn?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    if (focus) btn?.focus();
  };

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} subtitleClass="max-w-[64ch]" />

        {/* Tabs */}
        <div className="relative mt-8 border-b border-[#E5E5E5] lg:mt-12 2xl:mt-[60px]">
          <div role="tablist" aria-label={data.tag} className="flex overflow-x-auto scrollbar-hide">
            {data.items.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`env-tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`env-panel-${t.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`relative min-w-[200px] flex-1 shrink-0 cursor-pointer px-4 py-3 text-left text-18 transition-colors lg:py-4 ${
                    isActive ? "bg-[linear-gradient(180deg,#FFFFFF_0%,#E3ECFB_100%)]" : "hover:bg-[#fafafa]"
                  }`}
                >
                  <span className={`block ${isActive ? "text-primary" : "text-[#333]"}`}>{t.tab}</span>
                  <span className={`block ${isActive ? "text-primary" : "text-paragraphlte"}`}>{t.tabSub}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-px h-px bg-primary transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Next tab, floating over the end of the row */}
          {active < last && (
            <button
              type="button"
              onClick={() => select(active + 1)}
              aria-label={`Next: ${data.items[active + 1].tab}`}
              className="absolute top-1/2 right-5 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-[0_0_7px_1px_#dcd9d9] transition-colors hover:bg-[#EEF5FF] md:flex"
            >
              <ArrowRight className="size-6" strokeWidth={1} />
            </button>
          )}
        </div>

        {/* Active panel */}
        <motion.div
          key={item.id}
          id={`env-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`env-tab-${item.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[1.19fr_1fr] lg:gap-12 2xl:gap-[100px]"
        >
          <div className="order-2 lg:order-1">
            <p className="text-18 text-paragraph">{item.label}</p>
            <h3 className="mt-4 text-24 tracking-[-3%] text-primary lg:mt-6">{item.title}</h3>
            <p className="mt-4 text-18 text-paragraph lg:mt-6">{item.description}</p>

            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-10 lg:gap-y-6">
              {item.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-18 text-paragraph">
                  <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-primary 3xl:mt-1">
                    <Check className="size-3 text-white" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 lg:mt-12 2xl:gap-x-4">
              <span className="text-18 text-primary">Typical cameras:</span>
              {item.cameras.map((c) => (
                <span key={c} className="rounded-full border border-[#D3D3D3] px-4 py-2 text-16 !leading-[1.2] text-primary">
                  {c}
                </span>
              ))}
            </div>

            <p className="mt-6 border-l-2 border-primary py-2 pl-4 text-18 text-primary lg:mt-6">{item.note}</p>

            <div className="mt-4">
              <CustomButton text={item.button.text} href={item.button.href} bgButton="bg-primary" dark className="!py-3" />
            </div>
          </div>

          <div className="relative order-1 aspect-[1.3] w-full overflow-hidden rounded-2xl lg:order-2">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Site not listed */}
        <p className="mt-8 rounded-2xl bg-[#f5f8fc] px-5 py-5 text-18 text-paragraph lg:mt-10 lg:px-6 2xl:py-6">
          {data.footer.text}{" "}
          <Link
            href={data.footer.link.href}
            className="font-semibold text-primary underline underline-offset-4 hover:no-underline"
          >
            {data.footer.link.text}
          </Link>{" "}
          {data.footer.after}
        </p>
      </div>
    </section>
  );
}
