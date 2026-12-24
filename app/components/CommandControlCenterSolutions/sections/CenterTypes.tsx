"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import styles from "./fade.module.css";
import WallDiagram, { WINDOW_COLORS, type WallLabels, type WallLayout, type WindowKind } from "./WallDiagram";

interface CenterType {
  tab: string; // tab label; also the value picked in the form's "Center type" field
  who: string;
  title: string;
  lead: string;
  wall: string;
  ops: string;
  ctl: string;
  int: string;
  layout: WallLayout;
}

export interface CenterTypesData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  diagram: {
    title: string; // "Typical wall & desk layout"
    legend: Record<WindowKind, string>;
    swipe: string; // phones only: the diagram scrolls sideways
    caption: string;
    ariaLabel: string;
    labels: WallLabels;
  };
  labels: { wall: string; ops: string; ctl: string; int: string };
  button: string;
  types: CenterType[];
}

const SPECS = ["wall", "ops", "ctl", "int"] as const;

// Center types: one tab per type, each with an illustrative wall and desk layout beside its details. Every type's text
// is in the server HTML (inactive panels are hidden). "Discuss this center type" opens the enquiry form with it picked.
export default function CenterTypes({ data }: { data: CenterTypesData }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const D = data.diagram;

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + data.types.length) % data.types.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="types" className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" />

        <div role="tablist" aria-label="Command center types" className="mt-52 grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-4">
          {data.types.map((t, i) => (
            <button
              key={t.tab}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ct-tab-${i}`}
              aria-controls={`ct-panel-${i}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 cursor-pointer rounded-[14px] border px-3 py-2.5 text-[15px] font-medium leading-[1.25] tracking-[-0.03em] transition-colors duration-200 md:rounded-full md:px-6 md:py-3 md:text-18 ${
                active === i
                  ? "border-primary bg-primary text-white"
                  : "border-[#D3D3D3] bg-white text-paragraph hover:border-primary/75 hover:bg-primary/75 hover:text-white"
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>

        {data.types.map((t, i) => (
          <div
            key={t.tab}
            id={`ct-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`ct-tab-${i}`}
            hidden={active !== i}
            className={`mt-8 grid gap-[30px] lg:mt-52 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0 ${styles.fadeIn}`}
          >
            {/* Diagram */}
            <div className="flex flex-col rounded-2xl bg-[#F6F4F2] p-5 lg:min-h-[420px]">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-paragraph">
                <span className="uppercase tracking-[0.06em]">{keepCaseWords(D.title)}</span>
                <span className="flex flex-wrap gap-3">
                  {(Object.keys(D.legend) as WindowKind[]).map((k) => (
                    <span key={k} className="inline-flex items-center gap-[5px]">
                      <i aria-hidden="true" className="inline-block size-[9px] rounded-full" style={{ background: WINDOW_COLORS[k] }} />
                      {D.legend[k]}
                    </span>
                  ))}
                </span>
              </div>
              <span className="mb-1.5 hidden text-[12px] text-paragraph max-[640px]:block">{D.swipe}</span>
              <div className="-mx-1 max-w-full overflow-x-auto px-1 min-[641px]:mx-0 min-[641px]:overflow-visible min-[641px]:px-0">
                <WallDiagram layout={t.layout} labels={D.labels} label={D.ariaLabel} />
              </div>
              <p className="mt-2 text-[13px] text-[#636363]">{D.caption}</p>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-[22px] rounded-2xl bg-[#F6F6F6] p-[22px] md:p-8">
              <div>
                <span className="text-[15px] uppercase tracking-[0.06em] text-paragraph">{keepCaseWords(t.who)}</span>
                <h3 className="mt-1 text-[clamp(26px,2.4vw,34px)] font-normal leading-[1.2] tracking-[-0.01em] text-primary">{t.title}</h3>
              </div>
              <p className="text-18 text-paragraph">{t.lead}</p>
              <dl className="grid gap-3 md:grid-cols-2">
                {SPECS.map((k) => (
                  <div key={k} className="grid gap-1 rounded-xl bg-white p-4">
                    <dt className="text-[13px] uppercase tracking-[0.06em] text-[#636363]">{keepCaseWords(data.labels[k])}</dt>
                    <dd className="text-[17px] font-medium leading-[1.4] text-primary">{t[k]}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <CustomButton
                  text={data.button}
                  href={enquiryHref("new", { model: t.tab, src: data.button })}
                  hideUrl
                  icon="ArrowRight"
                  bgButton="bg-primary"
                  dark
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
