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

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-12 2xl:mt-14 2xl:gap-16">
          <div>
            {/* Tested with you */}
            <div className="rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4 border-1 border-[#F5F5F5] lg:p-5">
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

            {/* Deliverables */}
            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-10.5 lg:gap-y-5">
              {data.deliverables.map((d) => (
                <li key={d.title} className="flex items-start gap-3 text-18 text-paragraph">
                  <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-primary 3xl:mt-1">
                    <Check className="size-3 text-white" strokeWidth={3} />
                  </span>
                  <span>
                    {d.title} {d.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* CCTV AMC */}
          <div className="rounded-2xl bg-[linear-gradient(135deg,#1A2E6E_0%,#4A7DFF_100%)] p-5 text-white lg:p-6">
            <h3 className="text-24 tracking-[-3%]">{amc.title}</h3>
            <p className="mt-3 text-18 text-white/90 lg:mt-4">{amc.description}</p>
            <div className="mt-5 lg:mt-6">
              <CustomButton text={amc.button.text} shortText={amc.button.shortText} href={amc.button.href} icon="ArrowRight" bgButton="bg-white" className="!border-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
