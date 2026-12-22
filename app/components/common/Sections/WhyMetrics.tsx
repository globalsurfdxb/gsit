import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { ServiceCard, type ServiceItem, type TextLink } from "./ServicesGrid";
import { Linked } from "@/app/components/common/TextLinks";

export interface WhyItem {
  value?: string; // optional: a point without a figure shows just its title and text
  title: string;
  titleAs?: "h3" | "p"; // tag of the title under a figure (default h3); "p" for a label that is not a heading
  text?: string; // optional: a figure and its title are enough
}

export interface WhyDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  reasons?: ServiceItem[]; // optional icon cards above the figures (Barco partner page)
  data: WhyItem[];
  columns?: 3 | 4; // figures per row on desktop (default 3)
  related?: { text: string; links: TextLink[] }; // optional line of links under the figures
}

// Figures in a row, each with a blue rule on its left; also used under other sections
export function WhyFigures({ items, columns = 3 }: { items: WhyItem[]; columns?: 3 | 4 }) {
  return (
    <div className={`mt-52 grid gap-3 ${columns === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((item, i) => (
        <div key={i} className="grid min-w-0 gap-1.5 border-l-2 border-primary py-1.5 pl-[18px]">
          {item.value && (
            <b className="text-[20px] font-medium tabular-nums tracking-[-0.03em] text-primary lg:text-[24px]">
              {item.value}
            </b>
          )}
          {(() => {
            const Title = item.titleAs ?? "h3";
            return <Title className="text-[18px] font-medium tracking-[-0.03em] text-[#111]">{item.title}</Title>;
          })()}
          {item.text && <p className="text-16 text-paragraph">{item.text}</p>}
        </div>
      ))}
    </div>
  );
}

interface Props {
  data: WhyDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function WhyMetrics({ data, variant, subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {data.reasons && (
          <div className="mt-52 grid gap-3 lg:grid-cols-3">
            {data.reasons.map((r) => (
              <ServiceCard key={r.title} item={r} />
            ))}
          </div>
        )}
        <WhyFigures items={data.data} columns={data.columns} />
        {data.related && (
          <p className="mt-5 text-[15px] text-paragraph">
            <Linked value={data.related} />
          </p>
        )}
      </div>
    </section>
  );
}
