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
        <SectionHeader data={data} subtitleClass="max-w-[58ch]" />

        {/* Tabs */}
        <div className="relative mt-8 lg:mt-12 2xl:mt-16 flex items-center gap-3 border-b border-[#E5E5E5]">
          <div role="tablist" aria-label={data.tag} className="flex flex-1 overflow-x-auto scrollbar-hide">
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
                  className={`relative min-w-[180px] flex-1 shrink-0 cursor-pointer px-4 py-3 text-left transition-colors lg:py-4 2xl:px-5 ${
                    isActive ? "bg-[linear-gradient(180deg,#EEF5FF_0%,#FFFFFF_100%)]" : "hover:bg-[#fafafa]"
                  }`}
                >
                  <span className={`block text-18 ${isActive ? "text-primary" : "text-[#333]"}`}>{t.tab}</span>
                  <span className={`block text-16 ${isActive ? "text-primary" : "text-paragraphlte"}`}>{t.tabSub}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-px h-0.5 bg-primary transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {active < last && (
            <button
              type="button"
              onClick={() => select(active + 1)}
              aria-label={`Next: ${data.items[active + 1].tab}`}
              className="mb-1 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D3D3D3] bg-white text-primary transition-colors hover:border-primary 3xl:size-12"
            >
              <ArrowRight className="size-5" strokeWidth={1.2} />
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
          className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 2xl:gap-20"
        >
          <div className="order-2 lg:order-1">
            <p className="text-16 text-paragraph">{item.label}</p>
            <h3 className="mt-3 text-27-medium text-primary lg:mt-4">{item.title}</h3>
            <p className="mt-3 max-w-[64ch] text-18 text-paragraph lg:mt-4">{item.description}</p>

            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-8">
              {item.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-18 text-paragraph">
                  <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-primary 3xl:mt-1">
                    <Check className="size-3 text-white" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 lg:mt-8">
              <span className="mr-1 text-16 text-primary">Typical cameras:</span>
              {item.cameras.map((c) => (
                <span key={c} className="rounded-full border border-primary/25 px-3.5 py-1.5 text-16 text-primary">
                  {c}
                </span>
              ))}
            </div>

            <p className="mt-6 border-l-2 border-primary pl-4 text-16 text-primary lg:mt-8">{item.note}</p>

            <div className="mt-6 lg:mt-8">
              <CustomButton text={item.button.text} href={item.button.href} icon="ArrowRight" bgButton="bg-primary" dark />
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
        <p className="mt-8 rounded-2xl bg-[#f5f8fc] px-5 py-4 text-16 text-paragraph lg:mt-12 lg:px-6">
          {data.footer.text}{" "}
          <Link
            href={data.footer.link.href}
            className="font-medium text-primary underline underline-offset-4 hover:no-underline"
          >
            {data.footer.link.text}
          </Link>{" "}
          {data.footer.after}
        </p>
      </div>
    </section>
  );
}
