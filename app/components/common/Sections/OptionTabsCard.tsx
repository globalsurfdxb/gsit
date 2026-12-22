"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface OptionTab {
  label: string; // tab button text, e.g. "Cat6A"
  title: string; // panel heading, e.g. "Cat6A Cabling"
  badge?: string; // small chip beside the title, e.g. "Default for new offices"
  text: string;
  stats: { label: string; value: string }[]; // shown as tinted boxes, two per row
  bestFit?: { label: string; text: string }; // "Best fit: ..." line at the bottom of the panel
}

export interface OptionTabsCardData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  note?: string; // highlighted line under the copy (blue rule on the left)
  tabs: OptionTab[];
  footnote?: string; // full-width tinted band under the section
}

interface Props {
  data: OptionTabsCardData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  // Opt-in: every tab panel is in the page HTML on load (inactive ones hidden), so all tabs' text can be read without clicking.
  // Off keeps a single panel that shows the active tab.
  renderAllPanels?: boolean;
}

// One tab's content: title and badge, text, stats and the "Best fit" line
function TabPanelBody({ tab }: { tab: OptionTab }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[20px] font-normal tracking-[-0.02em] text-primary lg:text-24">{tab.title}</h3>
        {tab.badge && <span className="rounded-xl bg-[#eef4fd] px-4 py-2 text-[15px] text-primary lg:text-16">{tab.badge}</span>}
      </div>
      <p className="mt-5 border-b border-[#d3d3d3] pb-6 text-16 leading-[1.625] text-paragraph lg:text-18">{tab.text}</p>

      <div className="grid gap-4 border-b border-[#d3d3d3] py-6 sm:grid-cols-2">
        {tab.stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-bgF5F9FC px-4 py-5">
            <p className="text-16 text-paragraph lg:text-18">{s.label}</p>
            <p className="mt-2 text-[20px] tracking-[-0.02em] text-primary lg:text-24">{s.value}</p>
          </div>
        ))}
      </div>

      {tab.bestFit && (
        <p className="mt-6 border-l border-primary pl-4 text-16 leading-[1.6] text-paragraph lg:text-18">
          <span className="text-primary">{tab.bestFit.label}:</span> {tab.bestFit.text}
        </p>
      )}
    </>
  );
}

// Copy on the left, a tabbed comparison card on the right (e.g. Cat6 / Cat6A / Fiber Optic on the structured cabling page)
export default function OptionTabsCard({ data, variant = "subtitle", subtitleClass, renderAllPanels = false }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  // Left/right arrows move between tabs, Home/End jump to the ends
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = data.tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
            {data.note && <p className="mt-8 border-l border-primary py-2 pl-4 text-16 leading-[1.625] text-primary lg:mt-10 lg:text-18">{data.note}</p>}
          </div>

          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#d3d3d3] bg-white">
            <div role="tablist" aria-label={data.tag} className="grid border-b border-[#e3e3e3]" style={{ gridTemplateColumns: `repeat(${data.tabs.length}, minmax(0, 1fr))` }}>
              {data.tabs.map((t, i) => {
                const on = i === active;
                return (
                  <button
                    key={t.label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${i}`}
                    aria-selected={on}
                    aria-controls={renderAllPanels ? `${uid}-panel-${i}` : `${uid}-panel`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={`-mb-px cursor-pointer border-b-2 px-3 py-4 text-16 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary lg:py-5 lg:text-18 ${
                      i > 0 ? "border-l border-l-[#e3e3e3]" : ""
                    } ${on ? "border-b-primary bg-linear-to-b from-[#f3f7fe] to-[#e3edfc] text-primary" : "border-b-transparent text-paragraph hover:text-primary"}`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {renderAllPanels ? (
              data.tabs.map((t, i) => (
                <div key={t.label} role="tabpanel" id={`${uid}-panel-${i}`} aria-labelledby={`${uid}-tab-${i}`} hidden={i !== active} className="p-5 lg:p-6">
                  <TabPanelBody tab={t} />
                </div>
              ))
            ) : (
              <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`} className="p-5 lg:p-6">
                <TabPanelBody tab={data.tabs[active]} />
              </div>
            )}
          </div>
        </div>

        {data.footnote && <p className="mt-52 rounded-2xl bg-bgF5F9FC p-4 lg:p-6 text-16 leading-[1.625] text-primary lg:text-18">{data.footnote}</p>}
      </div>
    </section>
  );
}
