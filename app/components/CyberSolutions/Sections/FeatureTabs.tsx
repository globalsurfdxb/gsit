"use client";

import { useState } from "react";
import { ServiceCard, type ServiceItem } from "@/app/components/common/Sections/ServicesGrid";

// Feature cards split into tabs (e.g. "Core Features" / "Advanced Features"), each tab with a short line under its name
export default function FeatureTabs({ tabs, columns = 3 }: { tabs: { label: string; sub?: string; items: ServiceItem[] }[]; columns?: 3 | 4 }) {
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
      <div role="tabpanel" className={`mt-4 grid gap-3 md:grid-cols-2 ${columns === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
        {tabs[active].items.map((it) => (
          <ServiceCard key={it.title} item={it} />
        ))}
      </div>
    </div>
  );
}
