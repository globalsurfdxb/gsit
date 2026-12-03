import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface IconCardsFeaturedData {
  tag: string;
  heading: string;
  highlightLast: number;
  subheading?: string; // blue line under the heading
  description?: string; // paragraph under the sub-line
  // icon: a lucide-react icon name. tall: the card spans two rows (put it third for the 2 + tall layout);
  // note: an extra line under a rule, used on the tall card
  cards: { icon: string; title: string; text: string; tall?: boolean; note?: string }[];
}

interface Props {
  data: IconCardsFeaturedData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Header with a blue sub-line, then icon cards three to a row; one card can run the full height of two rows
// (e.g. "Structured Cabling Testing & Project Handover")
export default function IconCardsFeatured({ data, variant = "subtitle", subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} subtitleClass={subtitleClass} variant={variant} />
        {data.subheading && <p className="mt-4 text-[20px] leading-[1.4] tracking-[-0.02em] text-primary lg:text-24">{data.subheading}</p>}
        {data.description && <p className="mt-6 max-w-[110ch] text-16 leading-[1.625] text-paragraph lg:text-18">{data.description}</p>}
        <div className="mt-52 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {data.cards.map((c) => (
            <article
              key={c.title}
              className={`flex min-w-0 flex-col rounded-2xl bg-linear-to-b from-white to-[#fafafa] p-6 shadow-[0_0_0_1px_#f2f2f2] ${c.tall ? "lg:row-span-2" : ""}`}
            >
              <span className="grid size-[58px] place-items-center rounded-lg bg-[#eef5ff] text-primary">
                <LucideIcon name={c.icon} className="size-7" strokeWidth={1} />
              </span>
              <h3 className="mt-8 text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-primary lg:text-24">{c.title}</h3>
              <p className="mt-4 text-16 leading-[1.625] text-paragraph lg:text-18">{c.text}</p>
              {c.note && <p className="mt-6 border-t border-[#d3d3d3] pt-6 text-16 leading-[1.625] text-paragraph lg:text-18">{c.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
