import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CablingStepCards from "@/app/components/CablingServicePage/Sections/CablingStepCards";
import type { OfficeFitoutData } from "../data";

export default function OfficeFitoutSection({ data }: { data: OfficeFitoutData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitleBorder" subtitleClass="max-w-none" />

        <CablingStepCards steps={data.steps} />

        <aside className="mt-8 rounded-2xl bg-[#F5F9FC] p-6">
          <h3 className="text-[24px] font-medium leading-8 tracking-[-0.03em] text-primary">
            {data.coordination.title}
          </h3>
          <p className="mt-3 text-[18px] leading-[26px] text-paragraph">
            {data.coordination.description}
          </p>
        </aside>
      </div>
    </section>
  );
}
