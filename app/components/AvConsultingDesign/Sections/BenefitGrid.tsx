import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface BenefitGridData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { icon: string; title: string; text: string }[]; // icon: a lucide-react icon name
}

interface Props {
  data: BenefitGridData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Benefits: icon chip, blue title and a short paragraph, three to a row
export default function BenefitGrid({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {data.items.map((b) => (
            <div key={b.title} className="flex min-w-0 flex-col lg:px-6">
              <span className="grid size-[58px] place-items-center rounded-lg bg-[#eef5ff] text-primary">
                <LucideIcon name={b.icon} className="size-7" strokeWidth={1} />
              </span>
              <h3 className="mt-10 text-24 font-normal leading-[1.3] tracking-[-0.02em] text-primary">{b.title}</h3>
              <p className="mt-4 text-18 text-paragraph">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
