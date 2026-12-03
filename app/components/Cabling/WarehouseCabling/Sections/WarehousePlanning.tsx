import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

type PlanningData = typeof import("../data").warehouseCablingData.planning;

export function WarehousePlanning({ data }: { data: PlanningData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="defaultBorder" subtitleClass="max-w-[539px]" />
        <div className="mt-[52px] grid gap-8 xl:grid-cols-[1.1fr_1fr] xl:gap-[42px]">
          <article className="rounded-2xl border-4 border-white bg-[linear-gradient(to_bottom,#eceffc_0%,#fff_100%)] p-6 shadow-[0_16px_32px_rgba(17,74,159,0.12)] xl:sticky xl:top-0 xl:self-start">
            <div className="flex min-h-[420px] flex-col gap-6">
              <p className="text-[42px] font-normal leading-[60px] tracking-[-0.01em] text-primary sm:text-[48px] xl:text-[56px]">{data.distance}</p>
              <Image src="/assets/images/cabling/warehouse/planning-divider.svg" alt="" width={771} height={1} className="block h-auto max-w-full" />
              <div className="flex flex-col gap-4 text-[18px] font-medium leading-[32px] tracking-[-0.03em]">
                <p className="text-primary">{data.distanceDescription}</p>
                <p className="text-[#A9A9A9]">{data.note}</p>
              </div>
            </div>
          </article>

          <ol className="flex flex-col gap-4">
            {data.steps.map((step, index) => (
              <li
                key={step.number}
                className={`group flex gap-4 border-b py-6 transition-colors duration-200 ${
                  index === data.steps.length - 1 ? "border-transparent" : "border-[#D3D3D3]"
                } hover:border-primary`}
              >
                <span className="grid size-[42px] shrink-0 place-items-center rounded-lg bg-[#F8F9FD] text-[18px] leading-[26px] text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  {step.number}
                </span>
                <div className="min-w-0 flex-1">
                  <div>
                    <h3 className="text-[24px] font-medium leading-[36px] tracking-[-0.03em] text-paragraph transition-colors duration-200 group-hover:text-primary">
                      {step.title}
                    </h3>
                    <p className="text-[18px] leading-[26px] uppercase text-[#A9A9A9] transition-colors duration-200 group-hover:text-primary">
                      {step.location}
                    </p>
                  </div>
                  <p className="mt-2 text-[18px] leading-[26px] text-paragraph">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
