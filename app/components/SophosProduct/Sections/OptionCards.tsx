/* eslint-disable @next/next/no-img-element */
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface OptionCard {
  image: string;
  alt: string;
  title: string;
  badge?: { text: string; included?: boolean }; // "Optional" (blue) or "Included" (green)
  text: string;
}

export interface OptionCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  // help: blue "not sure?" tile at the end of a group's grid, linking to the quote form
  groups: { title?: string; cards: OptionCard[]; help?: { title: string; text: string; link: string; href: string } }[];
}

// Add-on / included component cards with a product image on top
export default function OptionCards({ data }: { data: OptionCardsData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52 grid gap-9">
          {data.groups.map((g, gi) => (
            <div key={gi}>
              {g.title && <h4 className="mb-4 text-[18px] font-medium tracking-[-0.02em] text-[#111]">{g.title}</h4>}
              <div className="grid gap-3 min-[621px]:grid-cols-2 min-[1101px]:grid-cols-3">
                {g.cards.map((c) => (
                  <article key={c.title} className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white transition-colors duration-300 hover:border-[#a7caff]">
                    <div className="aspect-[825/540] overflow-hidden border-b border-[#e5e5e5] bg-[#e3e6ea]">
                      <img
                        src={c.image}
                        alt={c.alt}
                        width={825}
                        height={540}
                        loading="lazy"
                        className="block h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2.5 p-5">
                      <h3 className="flex flex-wrap items-center gap-2 text-[19px] font-medium leading-[1.3] tracking-[-0.01em] text-[#111]">
                        {c.title}
                        {c.badge && (
                          <span
                            className={`inline-block whitespace-nowrap rounded-3xl border px-2.5 py-0.5 text-[12.5px] font-normal leading-[18px] tracking-normal ${
                              c.badge.included ? "border-[#d4ecd9] bg-[#eef8f0] text-[#0a7a1e]" : "border-[#d7e6fb] bg-[#eef5ff] text-primary"
                            }`}
                          >
                            {c.badge.text}
                          </span>
                        )}
                      </h3>
                      <p className="line-clamp-3 text-[15px] leading-[1.5] text-paragraph">{c.text}</p>
                    </div>
                  </article>
                ))}
                {g.help && (
                  <a
                    href={g.help.href}
                    className="flex flex-col justify-between gap-6 rounded-2xl bg-primary p-7 text-white transition-colors duration-200 hover:bg-[#0d3c84]"
                  >
                    <div>
                      <h3 className="text-[24px] font-medium leading-[1.25] tracking-[-0.02em]">{g.help.title}</h3>
                      <p className="mt-3 text-16 !leading-[1.5] text-[#d6e4fa]">{g.help.text}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-16 font-medium">
                      {g.help.link}
                      <ArrowRight strokeWidth={1.6} className="size-5" aria-hidden="true" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
