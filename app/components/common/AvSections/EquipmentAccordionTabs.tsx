"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import Card from "@/app/components/common/TabCard/Card";
import type { CardItem } from "@/app/components/common/TabCard/GridCard";

export interface EquipmentGroup {
  title: string;
  icon: string;
  cards: CardItem[];
}

export interface EquipmentAccordionTabsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tabs: { id: string; label: string; groups: EquipmentGroup[] }[];
}

interface Props {
  data: EquipmentAccordionTabsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  gridcount?: "2" | "3" | "4" | "5" | "6";
  /** Tag for each group label above its cards (default h3) */
  groupTitleTag?: "h3" | "p";
}

/** Pill tabs (one per system), each holding collapsible equipment groups with a card grid.
 *  Every tab's panel is in the HTML (unselected ones hidden), so search engines can read all tabs. */
export default function EquipmentAccordionTabs({ data, variant, subtitleClass, gridcount = "4", groupTitleTag: GroupTitle = "h3" }: Props) {
  const [activeId, setActiveId] = useState(data.tabs[0]!.id);
  // Toggled groups keyed `${tabId}:${index}`; untouched groups fall back to "first group open"
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const active = data.tabs.find((t) => t.id === activeId) ?? data.tabs[0]!;
  const count = data.tabs.length;

  // Small screens: the tab row scrolls sideways. When a tab is chosen, slide the row (smoothly) so the whole tab
  // is in view. Only the row scrolls, never the page; nothing moves on first load.
  const tabListRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const list = tabListRef.current;
    const tab = document.getElementById(`eq-tab-${activeId}`);
    if (!list || !tab) return;
    const pad = 16;
    const l = list.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    let delta = 0;
    if (t.left < l.left) delta = t.left - l.left - pad;
    else if (t.right > l.right) delta = t.right - l.right + pad;
    if (!delta) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: delta, behavior: reduce ? "auto" : "smooth" });
  }, [activeId]);

  const isOpen = (tabId: string, i: number) => toggled[`${tabId}:${i}`] ?? i === 0;
  const toggle = (tabId: string, i: number) => setToggled((s) => ({ ...s, [`${tabId}:${i}`]: !isOpen(tabId, i) }));

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : count - 1)) % count;
    setActiveId(data.tabs[next]!.id);
    document.getElementById(`eq-tab-${data.tabs[next]!.id}`)?.focus();
  };

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div ref={tabListRef} role="tablist" aria-label="Systems" className="mt-52 flex flex-nowrap gap-3 overflow-x-auto scrollbar-hide 2xl:gap-7.5">
          {data.tabs.map((tab, i) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                id={`eq-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`eq-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`shrink-0 cursor-pointer rounded-full border px-3 py-2 text-18 font-medium !leading-[1.25] tracking-[-3%] transition-colors lg:px-5 lg:py-3 lg:text-24 2xl:px-8 2xl:py-4 3xl:py-[21.8px] ${
                  selected
                    ? "border-primary bg-primary text-white"
                    : "border-[#D3D3D3] bg-white text-paragraph hover:border-primary/75 hover:bg-primary/75 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {data.tabs.map((tab) => (
        <div
          key={tab.id}
          id={`eq-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`eq-tab-${tab.id}`}
          hidden={tab.id !== active.id}
          className="mt-6 lg:mt-8"
        >
          {tab.groups.map((g, i) => {
            const open = isOpen(tab.id, i);
            const panelId = `eq-${tab.id}-${i}`;
            return (
              <div key={panelId} className="border-b border-[#D3D3D3]">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(tab.id, i)}
                  className="flex w-full cursor-pointer items-center gap-4 py-6 text-left"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#F5F8FD] text-primary lg:size-14">
                    <LucideIcon name={g.icon} className="size-6" strokeWidth={1} />
                  </span>
                  <GroupTitle className="flex-1 text-24 font-medium tracking-[-3%] text-primary">{g.title}</GroupTitle>
                  <ChevronDown
                    strokeWidth={1}
                    className={`size-7 shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!open}>
                    <div className="pb-8 pt-2">
                      <Card data={g.cards} gridcount={gridcount} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        ))}
      </div>
    </section>
  );
}
