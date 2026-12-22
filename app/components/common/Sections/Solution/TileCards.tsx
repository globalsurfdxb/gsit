import type { ReactNode } from "react";
import LucideIcon from "@/app/components/common/LucideIcon";
import type { TileItem } from "./types";
import { CAP, IconChip } from "./ui";

// Cards from the large home Wi-Fi handoff (overview, "Why choose us"): a small icon square, a blue title and grey text on a
// soft grey gradient, three to a row from 901px. small: the overview size (34px icon, smaller text); without it the
// "Why choose us" size (48px icon chip, larger title and text). An art item is an illustration tile drawn inline (TILE_ART below).
// The rings pulse with the shared .iot-ring animation (globals.css).

const SVG = "absolute inset-0 h-full w-full";

export const TILE_ART: Record<string, ReactNode> = {
  // Floor plan of a large home with access point coverage zones in each room
  homeFloorPlan: (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" fill="none" className={SVG} aria-hidden="true">
      <rect x="40" y="30" width="320" height="200" rx="6" fill="#fff" stroke="#c7d9fb" strokeWidth="2" />
      <path d="M170 30v90M170 160v70M40 130h90M210 130h150M260 30v60" stroke="#c7d9fb" strokeWidth="2" />
      <g fill="#114A9F" fillOpacity=".09" stroke="#114A9F" strokeOpacity=".35">
        <circle cx="105" cy="80" r="58" />
        <circle cx="300" cy="80" r="58" />
        <circle cx="105" cy="185" r="52" />
        <circle cx="285" cy="185" r="60" />
      </g>
      <g fill="#114A9F">
        <circle cx="105" cy="80" r="7" />
        <circle cx="300" cy="80" r="7" />
        <circle cx="105" cy="185" r="7" />
        <circle cx="285" cy="185" r="7" />
      </g>
      <g stroke="#114A9F" strokeWidth="2">
        <circle className="iot-ring" cx="300" cy="80" r="40" />
        <circle className="iot-ring" style={{ animationDelay: "1.1s" }} cx="105" cy="185" r="40" />
      </g>
    </svg>
  ),
  // Outdoor access point on a villa wall covering the garden and pool
  homeOutdoor: (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" fill="none" className={SVG} aria-hidden="true">
      <rect x="0" y="190" width="400" height="70" fill="#dfe8f6" />
      <rect x="0" y="40" width="150" height="150" fill="#fff" stroke="#c7d9fb" strokeWidth="2" />
      <rect x="30" y="80" width="40" height="50" fill="#eef5ff" stroke="#c7d9fb" />
      <rect x="88" y="110" width="40" height="80" fill="#eef5ff" stroke="#c7d9fb" />
      <rect x="210" y="205" width="150" height="34" rx="6" fill="#4578ff" fillOpacity=".35" />
      <path d="M222 220h126" stroke="#fff" strokeOpacity=".7" />
      <circle cx="340" cy="140" r="28" fill="#c7d9fb" />
      <rect x="337" y="150" width="6" height="42" fill="#9fb6dd" />
      <rect x="144" y="70" width="14" height="22" rx="3" fill="#114A9F" />
      <g stroke="#114A9F" strokeWidth="2" fill="none">
        <path d="M168 64a32 32 0 0 1 0 34" strokeOpacity=".7" />
        <path d="M180 52a50 50 0 0 1 0 58" strokeOpacity=".45" />
        <path d="M192 40a68 68 0 0 1 0 82" strokeOpacity=".25" />
      </g>
      <g stroke="#114A9F" strokeWidth="2">
        <circle className="iot-ring" cx="151" cy="81" r="60" />
        <circle className="iot-ring" style={{ animationDelay: "2.2s" }} cx="151" cy="81" r="60" />
      </g>
    </svg>
  ),
};

export default function TileCards({ items, small, className = "mt-52" }: { items: TileItem[]; small?: boolean; className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-6 min-[901px]:grid-cols-3 ${className}`}>
      {items.map((t) =>
        "art" in t ? (
          <figure
            key={t.art}
            role="img"
            aria-label={t.label}
            className="relative m-0 min-h-[220px] overflow-hidden rounded-xl bg-[linear-gradient(180deg,#f2f2f9,#f3f6ff)] min-[901px]:min-h-[250px]"
          >
            {TILE_ART[t.art]}
          </figure>
        ) : (
          <article key={t.title} className="flex min-w-0 flex-col rounded-xl bg-[linear-gradient(150deg,#fafbfd,#f3f4f6)] px-6 py-7 min-[901px]:min-h-[250px]">
            {small ? (
              <span className="mb-auto grid size-[34px] place-items-center rounded-lg bg-[#E8EDF6] text-primary">
                <LucideIcon name={t.icon} className="size-[18px]" strokeWidth={1.8} />
              </span>
            ) : (
              <IconChip icon={t.icon} className="mb-auto" />
            )}
            <h3
              className={`mb-3 mt-6 font-normal text-primary min-[901px]:mt-10 ${
                small ? "text-[19px] leading-[1.3] tracking-[-0.01em]" : "text-[20px] leading-[1.4] tracking-[-0.02em] lg:text-[22px] 3xl:text-[24px]"
              }`}
            >
              {t.title}
            </h3>
            <p className={small ? "text-[14.5px] leading-[1.6] text-[#6b6b6b]" : CAP}>{t.text}</p>
          </article>
        ),
      )}
    </div>
  );
}
