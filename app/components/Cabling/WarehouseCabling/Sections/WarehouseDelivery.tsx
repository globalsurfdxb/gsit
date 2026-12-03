import SectionHeader from "@/app/components/common/Heading/SectionHeader";

type DeliveryData = typeof import("../data").warehouseCablingData.delivery;

export function WarehouseDelivery({ data }: { data: DeliveryData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitleBorder" subtitleClass="max-w-[1000px]" />
        <div className="mt-[52px] grid gap-8 sm:grid-cols-2 xl:grid-cols-5 xl:gap-[30px]">
          {data.steps.map((step, index) => (
            <article key={step.title} className="flex flex-col gap-5">
              <div className="flex flex-col gap-6">
                <p className="text-[62px] font-bold leading-none text-[#DAE7F0]">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="text-[24px] font-normal leading-[36px] text-primary">{step.title}</h3>
              </div>
              <p className="text-[18px] leading-[26px] text-[#A9A9A9]">{step.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-[#F5F9FC] p-4">
          <p className="text-[18px] !uppercase pb-4 leading-[26px] text-paragraph">{data.workLabel}</p>
          <ul className="grid gap-3 border-t border-[#D3D3D3] pt-4 text-[18px] leading-[26px] text-primary sm:grid-cols-2 xl:grid-cols-4 xl:gap-[42px]">
            {data.liveWarehouseRules.map((rule) => <li key={rule} className="ml-[27px] list-disc marker:text-primary">{rule}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
