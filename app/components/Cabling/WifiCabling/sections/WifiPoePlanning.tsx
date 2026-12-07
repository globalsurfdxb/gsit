import { ArrowRight } from "lucide-react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface WifiPoePlanningData {
  header: SectionHeaderData;
  steps: readonly { chip: string; title: string; description: string }[];
  before: { label: string; text: string };
  note: { title: string; description: string };
}

/** "Plan Power and Cable Pathways Before Installation" — 3 linked PoE checks + notes. */
export default function WifiPoePlanning({ data }: { data: WifiPoePlanningData }) {
  const last = data.steps.length - 1;

  return (
    <section id="planning" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[652px]" />

        <ol className="mt-9 grid gap-9 lg:mt-[66px] lg:grid-cols-3 lg:gap-[82px]">
          {data.steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-col items-start gap-5 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:justify-items-start"
            >
              <span className="inline-flex items-center rounded-[4px] bg-[#F5F9FC] p-2 text-[16px] leading-none tracking-[-0.03em] text-primary">
                {step.chip}
              </span>
              <h3 className="text-24-medium text-primary">{step.title}</h3>
              <p className="text-18 text-paragraph">{step.description}</p>
              {index < last && (
                <span
                  aria-hidden="true"
                  className="absolute -right-[65px] top-[58px] hidden size-12 place-items-center rounded-full bg-primary text-white shadow-[0_3px_7px_rgba(26,63,166,0.3)] lg:grid"
                >
                  <ArrowRight className="size-5" strokeWidth={2} />
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-9 flex flex-col gap-6 lg:mt-[66px]">
          <p className="flex flex-col gap-1 border-t border-[#D3D3D3] pt-4 text-18 text-paragraph lg:flex-row lg:gap-4">
            <span className="shrink-0 text-primary">{data.before.label}</span>
            <span>{data.before.text}</span>
          </p>
          <div className="flex flex-col gap-3 rounded-2xl bg-[#F5F9FC] p-6">
            <h3 className="text-24-medium text-primary">{data.note.title}</h3>
            <p className="text-18 text-paragraph">{data.note.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
