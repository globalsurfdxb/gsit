import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface PartnerCard {
  icon: string;
  title: string;
  description: string;
  highlight: string;
}

export interface WhyOnePartnerData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  cards: PartnerCard[];
  footer: { title: string; description: string };
}

interface WhyOnePartnerSectionProps {
  data: WhyOnePartnerData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function WhyOnePartnerSection({
  data,
  variant = "subtitleBorder",
  subtitleClass = "max-w-[1600px]",
}: WhyOnePartnerSectionProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        {/* the design has no line under this header, so the variant's border is reset here */}
        <div className="[&>div]:border-b-0 [&>div]:pb-0">
          <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        </div>

        <div className="mt-52 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.cards.map((card) => (
            <div key={card.title} className="py-2 lg:p-6">
              <div className="flex w-14.5 h-14.5 items-center justify-center rounded-md bg-[#E8EDF6]">
                <LucideIcon name={card.icon} className="w-8 h-8 text-primary" strokeWidth={1} />
              </div>
              <h3 className="mt-6 lg:mt-8 text-26 text-primary tracking-[-3%]">{card.title}</h3>
              <p className="mt-4 max-w-[465px] text-18 text-paragraph">{card.description}</p>
              <p className="mt-4 border-l-2 border-primary pl-2.5 text-18 text-primary">
                {card.highlight}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 lg:mt-10.5 grid grid-cols-1 lg:grid-cols-2 3xl:grid-cols-[816px_1fr] items-center gap-3 lg:gap-8 3xl:gap-0 rounded-2xl bg-bgF5F9FC p-6">
          <h3 className="text-24 font-medium text-primary tracking-[-3%]">{data.footer.title}</h3>
          <p className="max-w-[730px] text-18 text-primary">{data.footer.description}</p>
        </div>
      </div>
    </section>
  );
}