"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Linked } from "@/app/components/common/TextLinks";
import type { LinkCard, Rich } from "./types";
import { DARK } from "./ui";

// Related pages as small link cards with an arrow.
// The card being hovered, focused or tapped turns navy; with none of them active the first card is navy (unless plainFirst).
// columns 5: two wide cards over three from 1024px (related services on the IT infrastructure pages)
export default function LinkCards({
  items,
  title,
  columns = 3,
  foot,
  plainFirst,
  className = "mt-52",
}: {
  items: LinkCard[];
  title?: string;
  columns?: 3 | 4 | 5;
  foot?: Rich;
  plainFirst?: boolean;
  className?: string;
}) {
  const rest = plainFirst ? -1 : 0; // the navy card while no card is active
  const [active, setActive] = useState(rest);
  return (
    <div className={className}>
      {title && <h3 className="mb-4 text-[22px] font-medium tracking-[-0.03em] text-primary">{title}</h3>}
      <div
        onMouseLeave={() => setActive(rest)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(rest);
        }}
        className={`grid gap-3 md:grid-cols-2 lg:gap-4 ${columns === 5 ? "lg:grid-cols-6" : columns === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}
      >
        {items.map((l, i) => {
          const d = i === active;
          return (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onTouchStart={() => setActive(i)}
              className={`group relative flex flex-col gap-1.5 rounded-2xl border p-5 pr-16 transition-[box-shadow,border-color] duration-300 lg:p-6 lg:pr-16 ${
                columns === 5 ? (i < 2 ? "lg:col-span-3" : "lg:col-span-2") : ""
              } ${d ? `border-transparent ${DARK}` : "border-[#e8ecf4] bg-white"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute right-5 top-5 grid size-8 place-items-center rounded-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                  d ? "bg-white text-primary" : "bg-primary text-white"
                }`}
              >
                <ArrowUpRight strokeWidth={1.5} className="size-4" />
              </span>
              <b className={`text-[19px] font-medium tracking-[-0.02em] ${d ? "text-white" : "text-primary"}`}>{l.title}</b>
              <span className={`text-16 ${d ? "text-white/80" : "text-paragraph"}`}>{l.text}</span>
              {l.more && <span className={`mt-auto pt-4 text-16 ${d ? "text-white" : "text-[#111]"}`}>{l.more}</span>}
            </Link>
          );
        })}
      </div>
      {foot && (
        <p className="mt-5 text-16 text-paragraph">
          <Linked value={foot} />
        </p>
      )}
    </div>
  );
}
