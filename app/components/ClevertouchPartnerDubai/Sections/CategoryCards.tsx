/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface CategoryCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { image: string; alt: string; kicker: string; title: string; text: string; href: string }[];
}

// Product categories as linked cards: the whole cut-out product shot, a use/size line, title and a short line
export default function CategoryCards({ data }: { data: CategoryCardsData }) {
  return (
    <section id="range" className="bg-white py-82 rounded-2xl scroll-mt-4">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />

        <div className="mt-52 grid gap-3 md:grid-cols-2">
          {data.items.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-colors duration-300 hover:border-[#c7d9fb]"
            >
              {/* Images are sized by height, so every card's picture is the same height */}
              <div className="flex aspect-[16/9] justify-center border-b border-[#efefef] bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] p-6 lg:p-8">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  className="h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col gap-2 p-5 lg:p-6">
                <p className="text-[13px] uppercase tracking-[0.06em] text-paragraph">{c.kicker}</p>
                <h3 className="flex items-center justify-between gap-3 text-24 font-medium tracking-[-3%] text-primary">
                  {c.title}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </h3>
                <p className="text-16 text-paragraph">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
