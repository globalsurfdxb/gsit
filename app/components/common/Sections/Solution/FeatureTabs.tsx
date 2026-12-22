"use client";

import { useState } from "react";
import { ServiceCard, type ServiceItem } from "@/app/components/common/Sections/ServicesGrid";

// Feature cards split into tabs (e.g. "Core Features" / "Advanced Features"), each tab with a short line under its name
// allPanels (opt-in): every tab's cards are in the page HTML, inactive ones hidden with CSS, so search engines see all of them
export default function FeatureTabs({
  tabs,
  columns = 3,
  allPanels = false,
}: {
  tabs: { label: string; sub?: string; items: ServiceItem[] }[];
  columns?: 3 | 4;
  allPanels?: boolean;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-52">
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-full border px-5 py-2 text-left transition-colors ${
              active === i ? "border-primary bg-primary text-white" : "border-[#dce5f5] bg-white text-[#111] hover:border-primary"
            }`}
          >
            <span className="block text-16 font-medium">{t.label}</span>
            {t.sub && <span className={`block text-[12.5px] ${active === i ? "text-white/80" : "text-paragraph"}`}>{t.sub}</span>}
          </button>
        ))}
      </div>
      {(allPanels ? tabs.map((_, i) => i) : [active]).map((i) => (
        <div
          key={i}
          role="tabpanel"
          aria-label={tabs[i].label}
          className={`mt-4 gap-3 md:grid-cols-2 ${columns === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"} ${i === active ? "grid" : "hidden"}`}
        >
          {tabs[i].items.map((it) => (
            <ServiceCard key={it.title} item={it} />
          ))}
        </div>
      ))}
    </div>
  );
}
