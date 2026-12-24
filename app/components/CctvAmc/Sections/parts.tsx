import type { ReactNode } from "react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

// Small building blocks shared by the CCTV AMC page sections (handoff "GS IT Service Pages" styles)

export { Linked, type TextWithLinks } from "@/app/components/common/TextLinks";
import { Linked, type TextWithLinks } from "@/app/components/common/TextLinks";

export interface HeadData {
  tag: string;
  heading: string; // "\n" splits the grey line from the blue line
  highlightLast: number;
  intro?: TextWithLinks;
  // "default": the site's default SectionHeader look (intro under the heading, no rule).
  // "split" (or left out): heading on the left, intro on the right, rule underneath. Keep both; pick per section as needed.
  variant?: HeadVariant;
}

export type HeadVariant = "default" | "split";

// Section heading in the chosen variant (see HeadData.variant)
export function AmcHead({ data }: { data: HeadData }) {
  if (data.variant === "default")
    return (
      <SectionHeader
        data={{ tag: data.tag, heading: data.heading, highlightLast: data.highlightLast }}
        variant="default"
        subheadNode={data.intro ? <Linked value={data.intro} /> : undefined}
      />
    );
  // "split" variant
  return (
    <div className="border-b border-[#d3d3d3] pb-4 lg:pb-6">
      <SectionTag text={data.tag} />
      <div className="flex flex-col items-baseline justify-between gap-4 pt-4 md:gap-6 lg:flex-row lg:items-center xl:pt-6.5">
        <div className="min-w-0 lg:flex-1">
          <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
        </div>
        {data.intro && (
          <div className="lg:flex-[0_1_52ch]">
            <p className="max-w-[69ch] text-18 text-paragraph lg:text-right">
              <Linked value={data.intro} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export const Section = ({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`scroll-mt-4 rounded-2xl bg-white py-82 ${className}`}>
    <div className="container">{children}</div>
  </section>
);

// Icon chip: 42px (small) or 52/58px square with the icon in brand blue
export function Chip({ icon, small = false, tone = "tint" }: { icon: string; small?: boolean; tone?: "tint" | "white" | "dark" }) {
  const bg = tone === "white" ? "bg-white text-primary" : tone === "dark" ? "bg-white/15 text-white" : "bg-[#eef4fd] text-primary";
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg ${bg} ${small ? "size-[42px]" : "size-[52px] sm:size-[58px]"}`}>
      <SvgIcon markup={icon} className={small ? "size-5" : "size-[22px]"} />
    </span>
  );
}

// Ticked list (blue circle check) or crossed list (red circle cross)
export function MarkList({ items, kind = "tick", onDark = false }: { items: string[]; kind?: "tick" | "cross"; onDark?: boolean }) {
  return (
    <ul className="mt-1 grid gap-2">
      {items.map((it) => (
        <li key={it} className={`relative pl-[26px] text-[15px] leading-[1.5] 3xl:text-[17px] ${onDark ? "text-white" : "text-paragraph"}`}>
          <span
            aria-hidden="true"
            className={`absolute top-[3px] left-0 grid size-4 place-items-center rounded-full ${
              kind === "tick" ? (onDark ? "bg-white/90" : "bg-[#eef5ff]") : "bg-[#fdecec]"
            }`}
          >
            {kind === "tick" ? (
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="#114a9f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4.5 8.2 2.2 2.2 4.8-5" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="#c40000" strokeWidth="1.6" strokeLinecap="round">
                <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
              </svg>
            )}
          </span>
          {it}
        </li>
      ))}
    </ul>
  );
}

// Cards with the blue-tint gradient (handoff "role" card), optional dark variant
export function RoleCard({ icon, title, text, dark = false }: { icon: string; title: string; text: string; dark?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-5 rounded-2xl p-6 ${
        dark ? "bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)]" : "bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]"
      }`}
    >
      <Chip icon={icon} tone={dark ? "dark" : "white"} />
      <div>
        <h3 className={`text-[20px] leading-[1.5] font-medium tracking-[-0.03em] lg:text-[24px] ${dark ? "text-white" : "text-primary"}`}>{title}</h3>
        <p className={`mt-3 text-18 ${dark ? "text-white" : "text-paragraph"}`}>{text}</p>
      </div>
    </div>
  );
}
