/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactElement } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ServiceStepsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  image: string;
  alt: string;
  // links: phrases in the text that link to another page, e.g. { text: "IT AMC with GS IT", href: "/it-amc-dubai" }
  steps: { title: string; text: string; links?: { text: string; href: string }[] }[];
}

interface Props {
  data: ServiceStepsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Text with some phrases turned into links (each phrase is linked at its first match)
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

// What GS IT does: a product photo beside numbered service tiles
export default function ServiceSteps({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
          <div className="overflow-hidden rounded-2xl bg-[#f4f5f6] lg:sticky lg:top-8">
            <img src={data.image} alt={data.alt} width={627} height={526} loading="lazy" className="h-auto w-full object-contain" />
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {data.steps.map((s, i) => (
              <li key={s.title} className="flex min-w-0 flex-col gap-2.5 rounded-2xl border border-[#efefef] bg-white p-[22px]">
                <span aria-hidden="true" className="text-[32px] font-bold leading-none tracking-[-0.03em] text-[#dae7f0]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{s.title}</h3>
                <p className="text-[15px] leading-[1.6] text-paragraph">{linkify(s.text, s.links)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
