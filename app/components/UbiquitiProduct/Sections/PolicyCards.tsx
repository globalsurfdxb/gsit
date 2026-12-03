import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface PolicyCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  cards: { kicker: string; title: string; items: string[] }[];
}

interface Props {
  data: PolicyCardsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// "Guest Access & Policies" on Ubiquiti product pages: side-by-side cards, each a kicker, a title and a tick list
export default function PolicyCards({ data, variant = "defaultBorder", subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-4 md:grid-cols-2 lg:gap-6">
          {data.cards.map((c) => (
            <article key={c.title} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[#e5e5e5] bg-linear-to-b from-white to-[#fafafa] p-5 lg:p-7">
              <span className="w-fit rounded bg-bgF5F9FC px-2 py-0.5 text-[12.5px] text-primary">{c.kicker}</span>
              <h3 className="text-24 font-medium tracking-[-3%] text-[#1a1a1a]">{c.title}</h3>
              <ul className="mt-1 grid gap-3">
                {c.items.map((it) => (
                  <li key={it} className="grid grid-cols-[24px_minmax(0,1fr)] items-start gap-2.5 text-16 text-paragraph lg:text-[17px]">
                    <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-[#eef5ff] text-primary">
                      <Check strokeWidth={1} className="size-3.5" aria-hidden />
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
