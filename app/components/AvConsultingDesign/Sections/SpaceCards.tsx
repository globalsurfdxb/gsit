import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface SpaceCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  linkText: string; // e.g. "Plan this space"
  columns?: 3 | 5; // cards per row on wide screens (default 5)
  spaces: { title: string; text: string; href: string; linkText?: string }[]; // linkText overrides the shared one
}

interface Props {
  data: SpaceCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Room types as link cards: title, a short line and a "Plan this space" link; the card tints on hover
export default function SpaceCards({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className={`mt-52 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${data.columns === 3 ? "" : "xl:grid-cols-5"}`}>
          {data.spaces.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group flex min-w-0 flex-col gap-4 rounded-[10px] border border-[#e3e3e3] bg-white p-4 md:p-6 transition-colors duration-300 hover:border-primary hover:bg-[#eef4fd]"
            >
              <h3 className="text-24 font-normal leading-[1.4] tracking-[-0.02em] text-[#4a4a4a] transition-colors group-hover:text-primary">{s.title}</h3>
              <p className="text-18 text-paragraph/60 transition-colors group-hover:text-paragraph">{s.text}</p>
              <span className="mt-auto flex items-center justify-between gap-3 pt-2 text-[17px] text-primary">
                {s.linkText ?? data.linkText}
                <ArrowRight strokeWidth={1} aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
