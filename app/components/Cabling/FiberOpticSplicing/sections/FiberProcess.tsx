import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface FiberProcessData {
  header: SectionHeaderData;
  stats: readonly { value: string; label: string }[];
  steps: readonly { number: string; title: string; description: string; chips?: readonly string[] }[];
}

/** "How a Splicing Job Is Delivered" (Figma 322:12295) — copy + loss figures left, 6-step timeline right. */
export default function FiberProcess({ data }: { data: FiberProcessData }) {
  return (
    <section id="how-it-works" className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-10 xl:grid-cols-[minmax(0,746fr)_minmax(0,821fr)] xl:gap-[52px]">
        <div className="min-w-0">
          <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          <dl className="mt-8 flex flex-col gap-4">
            {data.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col gap-2 border-b border-[#D3D3D3] pb-4">
                <dt className="text-24-medium order-1 text-primary">{stat.value}</dt>
                <dd className="order-2 text-18 text-paragraph">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="relative flex min-w-0 flex-col gap-6">
          {/* dashed rail through the step numbers */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[17px] top-[25px] border-l-2 border-dashed border-[#C9D6EA]"
          />
          {data.steps.map((step) => (
            <li key={step.number} className="relative flex items-start gap-5 md:gap-[42px]">
              <span className="relative grid size-9 shrink-0 place-items-center rounded-[4px] bg-primary text-[16px] leading-none text-white">
                {step.number}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <h3 className="text-24-medium text-primary">{step.title}</h3>
                <p className="text-18 text-[#A9A9A9]">{step.description}</p>
                {step.chips && (
                  <ul className="flex flex-wrap gap-2">
                    {step.chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-[#D3D3D3] bg-white py-2 pl-[18px] pr-4 text-[16px] font-medium leading-[26px] text-primary md:text-18"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
