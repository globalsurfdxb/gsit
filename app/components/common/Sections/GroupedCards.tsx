import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface GroupedCard {
  image: string;
  alt?: string;
  title: string;
  text: string;
  href?: string; // when set the card links there and shows an arrow
}

export interface GroupedCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  groups: { title: string; cards: GroupedCard[] }[]; // each group gets a numbered heading (01, 02...)
}

interface Props {
  data: GroupedCardsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Photo cards in numbered groups, four to a row (e.g. "Structured Cabling for Every Requirement":
// by building, by connected system, fiber and existing cabling)
export default function GroupedCards({ data, variant = "subtitle", subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {data.groups.map((g, gi) => (
          <div key={g.title} className="mt-52">
            <h3 className="flex items-center gap-5 border-b border-[#d3d3d3] px-4 pb-4 text-[20px] tracking-[-0.02em] text-primary lg:text-24">
              <span className="grid size-10 flex-none place-items-center rounded-lg bg-primary text-[15px] text-white">
                {String(gi + 1).padStart(2, "0")}
              </span>
              {g.title}
            </h3>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8">
              {g.cards.map((c) => {
                const body = (
                  <>
                    <div className="relative aspect-[335/275] overflow-hidden rounded-xl bg-[#eef2f8]">
                      <Image
                        src={c.image}
                        alt={c.alt ?? c.title}
                        fill
                        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-3.5 pb-4 pt-4">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-paragraph transition-colors group-hover:text-primary lg:text-[22px]">
                          {c.title}
                        </h4>
                        {c.href && <ArrowRight strokeWidth={1.4} aria-hidden className="mt-1.5 size-5 flex-none text-primary" />}
                      </div>
                      <p className="mt-2.5 text-16 leading-[1.5] text-paragraphlte transition-colors group-hover:text-paragraph">{c.text}</p>
                    </div>
                  </>
                );
                const cardCls =
                  "group flex h-full flex-col rounded-2xl bg-white p-1.5 shadow-[0_0_0_1px_#f0f0f0] transition-[background-color,box-shadow] duration-300 hover:bg-[#f5f8fd] hover:shadow-[0_16px_32px_-16px_rgba(17,74,159,0.3)]";
                return (
                  <li key={c.title} className="min-w-0">
                    {c.href ? (
                      <Link href={c.href} className={`${cardCls} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}>
                        {body}
                      </Link>
                    ) : (
                      <div className={cardCls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
