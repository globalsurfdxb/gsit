"use client";

import { useId, useState } from "react";
import { FileCheck2 } from "lucide-react";

interface Step {
  title: string;
  text: string;
  receive: { label: string; text: string };
}

// Numbered steps as tabs on the left; the picked step's detail and what you receive on the right.
// Below lg every step shows its detail under its name.
// allInHtml (opt-in): every step's detail is in the page HTML, inactive ones hidden with CSS, so search engines see all of them
export default function StepTabs({ items, allInHtml = false }: { items: Step[]; allInHtml?: boolean }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const step = items[active];

  const detail = (s: Step, i: number) => (
    <>
      <div aria-hidden="true" className="flex gap-1.5">
        {items.map((_, j) => (
          <i key={j} className={`h-[3px] w-8 rounded-full ${j === i ? "bg-primary" : "bg-[#e3e8f0]"}`} />
        ))}
      </div>
      <h3 className="mt-5 text-[22px] font-medium leading-[1.35] tracking-[-0.03em] text-primary lg:text-[26px]">{s.title}</h3>
      <p className="mt-2  text-paragraph  text-18">{s.text}</p>
      <div className="mt-5 flex items-start gap-3 border-t border-[#e3e8f0] pt-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eef5ff] text-primary">
          <FileCheck2 aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        <div>
          <p className="text-[13px] font-medium text-[#111]">{s.receive.label}</p>
          <p className="text-18 text-primary">{s.receive.text}</p>
        </div>
      </div>
    </>
  );

  return (
    <div className="mt-52 grid items-start gap-6 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] lg:gap-10">
      <div role="tablist" aria-orientation="vertical" className="grid">
        {items.map((s, i) => (
          <div key={s.title} className="border-b border-[#e3e8f0]">
            <button
              type="button"
              role="tab"
              id={`${uid}-t${i}`}
              aria-selected={active === i}
              aria-controls={`${uid}-p`}
              onClick={() => setActive(i)}
              className={`flex w-full cursor-pointer items-center gap-4 py-4 text-left text-18 transition-colors lg:text-18 ${
                active === i ? "text-primary lg:border-b-1 lg:border-[#111] lg:-mb-px" : "text-[#242e37] hover:text-primary"
              }`}
            >
              <span
                className={`grid h-7 min-w-8 place-items-center rounded-md border text-[13px] ${
                  active === i ? "border-primary bg-primary text-white" : "border-[#dce5f5] text-primary"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.title}
            </button>
            {/* phones and tablets: the detail opens under its step */}
            {allInHtml ? (
              // same smooth open as the FAQ accordion
              <div
                className={`grid transition-all duration-300 ease-in-out lg:hidden ${active === i ? "visible" : "invisible"}`}
                style={{ gridTemplateRows: active === i ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div className="pb-6">{detail(s, i)}</div>
                </div>
              </div>
            ) : (
              active === i && <div className="pb-6 lg:hidden">{detail(s, i)}</div>
            )}
          </div>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${uid}-p`}
        aria-labelledby={`${uid}-t${active}`}
        className="hidden rounded-2xl border border-[#e8ecf4] h-full bg-white p-8 shadow-[0_16px_40px_-24px_rgba(17,74,159,.25)] lg:block"
      >
        {allInHtml
          ? items.map((s, i) => (
              <div key={s.title} className={active === i ? undefined : "hidden"}>
                {detail(s, i)}
              </div>
            ))
          : detail(step, active)}
      </div>
    </div>
  );
}
