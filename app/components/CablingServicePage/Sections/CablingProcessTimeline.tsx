import Image from "next/image";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface ProcessStep {
  label: string;
  title: string;
  description: string;
}

interface CablingProcessTimelineData {
  header: SectionHeaderData;
  steps: readonly ProcessStep[];
}

const ARROW_ICON = "/assets/images/cabling/av-cabling/process-arrow.svg";

export default function CablingProcessTimeline({ data }: { data: CablingProcessTimelineData }) {
  const lastIndex = data.steps.length - 1;

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[652px]" />

        <ol className="mt-10 flex flex-col [--gap:56px] md:mt-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 xl:mt-[66px] xl:flex xl:flex-row xl:gap-[var(--gap)] 3xl:[--gap:82px]">
          {data.steps.map((step, index) => {
            // First (input) and last (handover) steps sit outside GS IT's scope: lighter tag.
            const external = index === 0 || index === lastIndex;
            // Tablet: two columns without the arrows; phone: one column with down arrows; desktop: one row
            return (
              <li key={step.title} className="relative flex min-w-0 flex-1 flex-col">
                <div className="flex flex-col gap-4 xl:gap-5">
                  <span
                    className={`self-start rounded-[4px] px-4 py-2 text-[16px] leading-none tracking-[-0.03em] ${
                      external ? "bg-[#F5F9FC] text-primary" : "bg-primary text-white"
                    }`}
                  >
                    {step.label}
                  </span>
                  <h3 className="text-24-medium text-primary">{step.title}</h3>
                  <p className="text-18 text-paragraph">{step.description}</p>
                </div>

                {index < lastIndex && (
                  <span
                    aria-hidden="true"
                    className="my-5 grid size-10 rotate-90 place-items-center rounded-full bg-primary shadow-[0_3px_7px_rgba(26,63,166,0.3)] md:hidden xl:absolute xl:grid xl:top-[86px] xl:right-[calc(var(--gap)/-2)] xl:my-0 xl:size-12 xl:translate-x-1/2 xl:rotate-0"
                  >
                    <Image src={ARROW_ICON} alt="" width={18} height={18} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
