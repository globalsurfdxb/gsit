import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface HandoverData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tested: { title: string; items: string[] };
  deliverables: { title: string; description: string }[];
  amc: { title: string; description: string; button: { text: string; href: string; shortText?: string } };
}

// "Handover": what is tested with the client, what they receive, and the CCTV AMC card.
export default function Handover({ data }: { data: HandoverData }) {
  const { tested, amc } = data;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} subtitleClass="max-w-[52ch]" />

        {/* Row 1: tested card + AMC card, equal height */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:mt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-8 2xl:mt-14">
          {/* Tested with you */}
          <div className="flex flex-col justify-center rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4 border-1 border-[#F5F5F5] lg:p-6">
            <h3 className="text-24 font-medium tracking-[-3%] text-primary">{tested.title}</h3>
            <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-5">
              {tested.items.map((t, i) => (
                <li key={t} className="flex gap-2 text-18 text-paragraph">
                  <span className="shrink-0 text-18-medium leading-[inherit] text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>

          {/* CCTV AMC */}
          <div className="flex flex-col rounded-2xl bg-[linear-gradient(135deg,#1A2E6E_0%,#4A7DFF_100%)] p-5 text-white lg:p-6">
            <h3 className="text-24 tracking-[-3%]">{amc.title}</h3>
            <p className="mt-3 text-18 text-white/90 lg:mt-4">{amc.description}</p>
            <div className="mt-5 lg:mt-auto lg:pt-6">
              <CustomButton text={amc.button.text} shortText={amc.button.shortText} href={amc.button.href} icon="ArrowRight" bgButton="bg-white" className="!border-white" />
            </div>
          </div>
        </div>

        {/* Row 2: deliverables across the full width */}
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#EDEDED] pt-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-6 lg:pt-10">
          {data.deliverables.map((d) => (
            <li key={d.title} className="flex items-start gap-3 text-18 text-paragraph">
              <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-primary 3xl:mt-1">
                <Check className="size-3 text-white" strokeWidth={3} />
              </span>
              <span>
                <span className="font-medium text-primary">{d.title}</span> {d.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
