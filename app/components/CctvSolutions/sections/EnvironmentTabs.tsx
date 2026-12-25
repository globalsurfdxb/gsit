"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import HashButton from "@/app/components/common/HashButton";

export interface EnvironmentItem {
  id: string;
  tab: string; // tab title, e.g. "Retail stores"
  tabSub?: string; // optional: grey line under the tab title
  label: string; // small line above the panel title
  title: string;
  description: string;
  points: string[];
  cameras: string[];
  note: string;
  button: { text: string; href: string; shortText?: string };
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

const arrowClass =
  "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-[0_0_7px_1px_#dcd9d9] transition-colors hover:bg-[#EEF5FF] md:flex";

// "Solutions by environment": one tab per site type, each showing what we cover,
// the cameras we typically use and a link to the full solution.
// The tab strip shows five tabs on large screens; the arrows select the next or previous tab and slide the strip with it.
// On phones the section is an accordion instead.
export default function EnvironmentTabs({ data }: { data: EnvironmentData }) {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0); // open accordion item on phones
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = data.items.length - 1;

  // Scroll only the tab strip (not the page) so the given tab is fully in view
  const reveal = (i: number) => {
    const el = stripRef.current;
    const tab = tabRefs.current[i];
    if (!el || !tab) return;
    const left = tab.offsetLeft - el.offsetLeft;
    const right = left + tab.offsetWidth;
    if (left < el.scrollLeft) el.scrollTo({ left, behavior: "smooth" });
    else if (right > el.scrollLeft + el.clientWidth) el.scrollTo({ left: right - el.clientWidth, behavior: "smooth" });
  };

  const select = (i: number, focus = false) => {
    setActive(i);
    reveal(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  // Arrows pick the next / previous tab, and also bring its neighbour into view
  // so the picked tab never sits under an arrow at the edge of the strip
  const step = (dir: -1 | 1) => {
    const i = active + dir;
    if (i < 0 || i > last) return;
    setActive(i);
    // One scroll: the neighbour sits right next to the picked tab, so revealing it shows both
    reveal(Math.min(Math.max(i + dir, 0), last));
  };

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <section id="environments" className="scroll-mt-8 bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} subtitleClass="max-w-[64ch]" />

        {/* Tablets and up: tab strip with the selected environment below */}
        <div className="hidden md:block">
          {/* Tabs: 3 visible on tablets, 5 on large screens */}
          <div className="relative mt-8 border-b border-[#E5E5E5] lg:mt-12 2xl:mt-[60px]">
            <div
              ref={stripRef}
              role="tablist"
              aria-label={data.tag}
              className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth scrollbar-hide"
            >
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
                    className={`relative shrink-0 basis-1/2 cursor-pointer snap-start px-4 py-3 text-left text-18 transition-colors md:basis-1/3 lg:basis-1/5 lg:py-4 ${
                      isActive ? "bg-[linear-gradient(180deg,#FFFFFF_0%,#E3ECFB_100%)]" : "hover:bg-[#fafafa]"
                    }`}
                  >
                    <span className={`block ${isActive ? "text-primary" : "text-[#333]"}`}>{t.tab}</span>
                    {t.tabSub && <span className={`block ${isActive ? "text-primary" : "text-paragraphlte"}`}>{t.tabSub}</span>}
                    <span
                      className={`absolute inset-x-0 -bottom-px h-px bg-primary transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* White fade behind each arrow, so it doesn't sit on top of tab text */}
            {active > 0 && (
              <>
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-linear-to-r from-white via-white/90 to-transparent md:block" />
                <button type="button" onClick={() => step(-1)} aria-label={`Previous: ${data.items[Math.max(active - 1, 0)].tab}`} className={`${arrowClass} left-2`}>
                  <ArrowLeft className="size-6" strokeWidth={1} />
                </button>
              </>
            )}
            {active < last && (
              <>
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-linear-to-l from-white via-white/90 to-transparent md:block" />
                <button type="button" onClick={() => step(1)} aria-label={`Next: ${data.items[Math.min(active + 1, last)].tab}`} className={`${arrowClass} right-2`}>
                  <ArrowRight className="size-6" strokeWidth={1} />
                </button>
              </>
            )}
          </div>

          {/* Every panel is in the HTML (so search engines get each environment's links and images); only the
              selected one is shown, and it fades in when picked. Hidden panels' images load only once shown. */}
          {data.items.map((t, i) => {
            const isActive = i === active;
            return (
              <motion.div
                key={t.id}
                id={`env-panel-${t.id}`}
                role="tabpanel"
                aria-labelledby={`env-tab-${t.id}`}
                hidden={!isActive}
                initial={{ opacity: 0, y: 8 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: isActive ? 0.35 : 0, ease: "easeOut" }}
                className="mt-8 lg:mt-10"
              >
                <EnvironmentPanel item={t} />
              </motion.div>
            );
          })}
        </div>

        {/* Phones: accordion, one environment open at a time (the first starts open) */}
        <div className="mt-8 border-t border-[#E5E5E5] md:hidden">
          {data.items.map((t, i) => {
            const isOpen = i === openMobile;
            return (
              <div key={t.id} className="border-b border-[#E5E5E5]">
                <h3>
                  <button
                    type="button"
                    id={`env-acc-btn-${t.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`env-acc-${t.id}`}
                    onClick={() => setOpenMobile(isOpen ? null : i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-4 text-left ${
                      isOpen ? "bg-[linear-gradient(180deg,#FFFFFF_0%,#EEF5FF_100%)]" : ""
                    }`}
                  >
                    <span>
                      <span className={`block text-18 ${isOpen ? "text-primary" : "text-[#333]"}`}>{t.tab}</span>
                      {t.tabSub && <span className={`block text-16 ${isOpen ? "text-primary" : "text-paragraphlte"}`}>{t.tabSub}</span>}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={1}
                      className={`size-6 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                {/* Closed items stay in the HTML, hidden, and fade in when opened */}
                <motion.div
                  id={`env-acc-${t.id}`}
                  role="region"
                  aria-labelledby={`env-acc-btn-${t.id}`}
                  hidden={!isOpen}
                  initial={{ opacity: 0, y: -6 }}
                  animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: isOpen ? 0.3 : 0, ease: "easeOut" }}
                  className="pt-2 pb-8"
                >
                  <EnvironmentPanel item={t} />
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Site not listed */}
        <p className="mt-8 rounded-2xl bg-[#f5f8fc] px-5 py-5 text-18 text-paragraph lg:mt-10 lg:px-6 2xl:py-6">
          {data.footer.text}{" "}
          {data.footer.link.href.startsWith("#") ? (
            <HashButton href={data.footer.link.href} className="font-semibold text-primary underline underline-offset-4 hover:no-underline">
              {data.footer.link.text}
            </HashButton>
          ) : (
            <Link
              href={data.footer.link.href}
              className="font-semibold text-primary underline underline-offset-4 hover:no-underline"
            >
              {data.footer.link.text}
            </Link>
          )}{" "}
          {data.footer.after}
        </p>
      </div>
    </section>
  );
}

// One environment's details: copy, checklist, cameras, note and button, with its photo
// (photo on top on small screens, on the right on large screens)
function EnvironmentPanel({ item }: { item: EnvironmentItem }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.19fr_1fr] lg:gap-12 2xl:gap-[100px]">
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
          <CustomButton text={item.button.text} shortText={item.button.shortText} href={item.button.href} hideUrl bgButton="bg-primary" dark className="!py-3" />
        </div>
      </div>

      <div className="relative order-1 aspect-[1.3]  lg:aspect-[2]  xl:aspect-[1.3] w-full overflow-hidden rounded-2xl lg:order-2">
        <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}
