import Link from "next/link";
import type { ReactElement } from "react";
import LucideIcon from "@/app/components/common/LucideIcon";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface WhatIsCablingData {
  tag: string;
  heading: string;
  highlightLast: number;
  subheading: string; // blue line under the heading
  // links: phrases in the paragraph that link to another page (each linked at its first match)
  paragraphs: { text: string; links?: { text: string; href: string }[] }[];
  cards: { icon: string; title: string; text: string }[]; // icon: a lucide-react icon name
}

function linkify(text: string, links: { text: string; href: string }[] = []) {
  let parts: (string | ReactElement)[] = [text];
  for (const l of links) {
    parts = parts.flatMap((p): (string | ReactElement)[] => {
      if (typeof p !== "string") return [p];
      const i = p.indexOf(l.text);
      if (i < 0) return [p];
      return [
        p.slice(0, i),
        <Link key={l.href} href={l.href} className="text-primary underline underline-offset-2 hover:no-underline">
          {l.text}
        </Link>,
        p.slice(i + l.text.length),
      ];
    });
  }
  return parts;
}
interface OverviewGridProps {
  data: WhatIsCablingData;
  subtitleClass?: string;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
}


// Intro to structured cabling: copy on the left, four benefit cards in a 2×2 grid on the right
export default function WhatIsCabling({ data, variant, subtitleClass }: OverviewGridProps) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <SectionHeader data={data} subtitleClass={subtitleClass} variant={variant} />
          <p className="mt-2 text-[20px] leading-[1.4] tracking-[-0.02em] text-primary lg:text-24">{data.subheading}</p>
          <div className="mt-4 grid gap-6 lg:mt-6">
            {data.paragraphs.map((p, i) => (
              <p key={i} className="text-16 leading-[1.625] text-paragraph lg:text-18">
                {linkify(p.text, p.links)}
              </p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
          {data.cards.map((c) => (
            <article key={c.title} className="flex min-w-0 flex-col rounded-2xl bg-bgF5F9FC p-6">
              <span className="grid size-[58px] place-items-center rounded-lg bg-[#e8eef7] text-primary">
                <LucideIcon name={c.icon} className="size-6" strokeWidth={1.2} />
              </span>
              <h3 className="mt-10 text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-primary lg:mt-12 lg:text-24">{c.title}</h3>
              <p className="mt-4 text-16 leading-[1.625] text-paragraph lg:text-18">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
