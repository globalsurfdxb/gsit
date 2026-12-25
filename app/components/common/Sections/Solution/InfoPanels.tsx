import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LucideIcon from "@/app/components/common/LucideIcon";
import HashButton from "@/app/components/common/HashButton";
import { Linked } from "@/app/components/common/TextLinks";
import type { InfoPanel, Tag } from "./types";
import { DARK, TINT, Tick } from "./ui";

const TONE: Record<Tag["tone"], string> = {
  green: "bg-[#edf7ef] text-[#0a7a1e]",
  blue: "bg-[#eef5ff] text-primary",
  amber: "bg-[#fff4e0] text-[#7a4b00]",
  grey: "bg-[#f1f1f1] text-[#555]",
};

// Small status pill with a dot, e.g. "Healthy" or "Moved to Link B"
export function TagPill({ tag }: { tag: Tag }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-medium leading-[1.4] ${TONE[tag.tone]}`}>
      <i aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {tag.text}
    </span>
  );
}

// Icon features: a chip beside a title and a line. plain: no rules between the items (switching overview)
export function FeatList({
  items,
  dark,
  plain,
  as: H = "h3",
  className = "",
}: {
  items: { icon: string; title: string; text: string }[];
  dark?: boolean;
  plain?: boolean;
  as?: "h3" | "h4";
  className?: string;
}) {
  return (
    <ul className={`m-0 grid list-none p-0 ${plain ? "gap-[18px]" : ""} ${className}`}>
      {items.map((f) => (
        <li
          key={f.title}
          className={`grid min-w-0 grid-cols-[42px_minmax(0,1fr)] gap-x-3.5 ${
            plain ? "" : `border-t py-4 first:border-t-0 first:pt-0 last:pb-0 ${dark ? "border-white/16" : "border-[#e3e8f0]"}`
          }`}
        >
          <span className={`row-span-2 grid size-[42px] place-items-center rounded-lg ${dark ? "bg-white/14 text-white" : "bg-[#eef5ff] text-primary"}`}>
            <LucideIcon name={f.icon} className="size-5" strokeWidth={1.5} />
          </span>
          <H className={`pt-0.5 text-[17px] font-medium leading-[1.4] tracking-[-0.01em] ${dark ? "text-white" : "text-[#111]"}`}>{f.title}</H>
          <p className={`mt-0.5 text-[15px] leading-[1.55] ${dark ? "text-white/84" : "text-paragraph"}`}>{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

const SURFACE: Record<InfoPanel["tone"], string> = {
  white: "border border-[#efefef] bg-white",
  tint: TINT,
  dark: DARK,
};

function Panel({ p }: { p: InfoPanel }) {
  const d = p.tone === "dark";
  return (
    <div className={`flex min-w-0 flex-col gap-2.5 rounded-2xl p-6 lg:p-8 ${SURFACE[p.tone]}`}>
      <h3 className={`text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-[24px] ${d ? "text-white" : "text-primary"} ${p.sub ? "-mb-1.5" : "mb-2"}`}>
        {p.title}
      </h3>
      {p.sub && <p className={`mb-2 text-[15px] ${d ? "text-white/78" : "text-[#6b6b6b]"}`}>{p.sub}</p>}
      {p.checks && (
        <ul className="m-0 grid list-none gap-x-7 gap-y-2.5 p-0 md:grid-cols-2">
          {p.checks.map((c) => (
            <Tick key={c} dark={d}>
              {c}
            </Tick>
          ))}
        </ul>
      )}
      {p.dots && (
        <ul className="m-0 grid list-none gap-2.5 p-0">
          {p.dots.map((t) => (
            <li key={t} className={`relative pl-[18px] text-[15px] leading-[1.55] ${d ? "text-white/85" : "text-paragraph"}`}>
              <i aria-hidden="true" className={`absolute left-0.5 top-[0.62em] size-1.5 rounded-full ${d ? "bg-white/70" : "bg-[#6b6b6b]"}`} />
              {t}
            </li>
          ))}
        </ul>
      )}
      {p.feats && <FeatList items={p.feats} dark={d} as="h4" />}
      {p.text && (
        <p className={`mt-auto border-t pt-3.5 text-[15px] leading-[1.55] ${d ? "border-white/16 text-white/85" : "border-[#dde3ee] text-paragraph"}`}>
          <Linked value={p.text} className={d ? "font-medium text-white underline underline-offset-[3px]" : "font-medium text-primary underline underline-offset-[3px] hover:no-underline"} />
        </p>
      )}
      {p.button &&
        (() => {
          const cls = `group/more mt-1.5 inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-16 font-medium transition-colors duration-300 ${
            d ? "border-white bg-white text-primary hover:bg-white/90" : "border-primary bg-white text-primary hover:bg-primary hover:text-white"
          }`;
          const inner = (
            <>
              {p.button.text}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
            </>
          );
          // hideUrl on a same-page "#…" target: a button, so no address shows on hover
          return p.button.hideUrl && p.button.href.startsWith("#") && p.button.href.length > 1 ? (
            <HashButton href={p.button.href} className={cls}>
              {inner}
            </HashButton>
          ) : (
            <Link href={p.button.href} className={cls}>
              {inner}
            </Link>
          );
        })()}
    </div>
  );
}

// Two panels side by side (white, tinted or navy): e.g. "SD-WAN is a good fit when" beside "You may not need SD-WAN yet",
// or encrypted connectivity beside segmentation. wideFirst: 7 / 5 split from 1024px
export default function InfoPanels({ items, wideFirst, className = "" }: { items: InfoPanel[]; wideFirst?: boolean; className?: string }) {
  return (
    <div className={`grid items-stretch gap-3 lg:gap-6 ${wideFirst ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-2"} ${className}`}>
      {items.map((p) => (
        <Panel key={p.title} p={p} />
      ))}
    </div>
  );
}
