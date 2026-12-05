import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import CablingStepCards from "./CablingStepCards";

interface CablingDeliveryData {
  header: SectionHeaderData;
  steps: { title: string; description: string }[];
  workLabel: string;
  liveRules: string[];
}

export default function CablingDelivery({ data }: { data: CablingDeliveryData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitleBorder" subtitleClass="max-w-[1000px]" />
        <CablingStepCards steps={data.steps} />
        <div className="mt-6 rounded-2xl bg-[#F5F9FC] p-4">
          <p className="pb-4 text-[18px] uppercase leading-[26px] text-paragraph">{data.workLabel}</p>
          <ul className="grid gap-3 border-t border-[#D3D3D3] pt-4 text-[18px] leading-[26px] text-primary sm:grid-cols-2 xl:grid-cols-4 xl:gap-[42px]">
            {data.liveRules.map((rule) => <li key={rule} className="ml-[27px] list-disc marker:text-primary">{rule}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
