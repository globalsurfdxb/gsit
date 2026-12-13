import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface WhyCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  // icon: a lucide-react icon name; outcome: the result for the business, pinned to the bottom of the card
  data: { icon: string; title: string; text: string; outcome: string }[];
}

interface Props {
  data: WhyCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Reasons to choose the brand: icon, title, a short paragraph and an outcome line, four to a row
export default function WhyCards({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.data.map((item) => (
            <article key={item.title} className="flex min-w-0 flex-col gap-3.5 rounded-2xl border border-[#efefef] bg-[#fcfcfc] p-6">
              <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary">
                <LucideIcon name={item.icon} className="size-5.5 text-primary" strokeWidth={1} />
              </span>
              <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{item.title}</h3>
              <p className="text-16 text-paragraph">{item.text}</p>
              <p className="mt-auto border-t border-[#e3e8f0] pt-3.5 text-[15px] text-primary">{item.outcome}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
