import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head, IconItem } from "../types";
import { Chip, DARK, Squares, TINT } from "./ui";

interface Props {
  id?: string;
  head: Head;
  lead: { icon?: string; value: string; title: string; text: string }; // icon: optional chip above the figure (IAM)
  items: IconItem[];
  subtitleClass?: string; // width of the section description (default max-w-[52ch])
}

// Why GS IT: a navy card with a large figure beside four reasons in a 2×2 grid
export default function WhyLead({ id, head, lead, items, subtitleClass = "max-w-[52ch]" }: Props) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-3 md:gap-6 lg:grid-cols-[minmax(0,.9fr)_minmax(0,2fr)]">
          <article className={`relative flex min-h-[280px] flex-col justify-between gap-10 overflow-hidden rounded-2xl p-6 lg:p-8 ${DARK}`}>
            <Squares />
            {lead.icon && <Chip icon={lead.icon} dark size="sm" />}
            <p className="text-[88px] font-medium leading-[0.9] tracking-[-0.04em] lg:text-[120px]">
              {lead.value}
            </p>
            <div>
              <h3 className="text-24 font-medium leading-[1.4] tracking-[-0.03em]">{lead.title}</h3>
              <p className="mt-3 max-w-[40ch] text-[16px] leading-[1.625] 3xl:text-[18px] 3xl:leading-[1.445]">{lead.text}</p>
            </div>
          </article>
          <div className="grid gap-3 md:grid-cols-2 md:gap-6">
            {items.map((r) => (
              <article key={r.title} className={`flex flex-col gap-8 rounded-2xl p-6 ${TINT}`}>
                <Chip icon={r.icon} />
                <div>
                  <h3 className="text-[20px] font-medium leading-[1.5] tracking-[-0.03em] text-primary lg:text-24">{r.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]">{r.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
