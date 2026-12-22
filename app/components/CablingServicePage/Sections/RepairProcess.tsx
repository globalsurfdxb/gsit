import CustomButton from "@/app/components/common/CustomButton";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { RepairProcessSectionData } from "../types";

function FaultTable({
  title,
  subtitle,
  rows,
  widenFirstFix = false,
}: {
  title: string;
  subtitle: string;
  rows: string[][];
  widenFirstFix?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-[#fafafa] p-4">
      <div className="flex flex-col gap-2">
        <h3 className="text-24-medium leading-[1.5] text-primary">{title}</h3>
        <p className="text-[clamp(16px,0.97vw,18px)] leading-[26px] text-paragraph">{subtitle}</p>
      </div>
      <div className="flex flex-col gap-4">
        {rows.map(([fault, fix], index) => (
          <div
            key={fault}
            className={`grid gap-2 pt-4 text-[clamp(16px,0.97vw,18px)] leading-[26px] text-paragraph xl:gap-[42px] ${
              widenFirstFix && index === 0
                ? "xl:grid-cols-[minmax(0,0.838fr)_minmax(0,1fr)]"
                : "xl:grid-cols-2"
            } ${index > 0 ? "border-t border-[#D3D3D3]" : ""}`}
          >
            <span>{fault}</span>
            <span className={`${widenFirstFix && index === 0 ? "xl:whitespace-nowrap" : ""} xl:text-right`}>
              {fix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RepairProcess({ data }: { data: RepairProcessSectionData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitleBorder" subtitleClass="max-w-[100ch]" />
        <div className="mt-[52px] grid gap-8 sm:grid-cols-2 2xl:grid-cols-5 2xl:gap-[30px]">
          {data.steps.map(([title, description], index) => (
            <div key={title} className="min-w-0">
              <p className="text-[clamp(48px,3.35vw,62px)] font-bold leading-none text-[#DAE7F0]">0{index + 1}</p>
              <h3 className="mt-6 text-24-medium leading-[1.5] text-primary">{title}</h3>
              <p className="mt-5 text-[clamp(16px,0.97vw,18px)] leading-[26px] text-[#A9A9A9]">{description}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {data.tables.map((table) => (
            <FaultTable
              key={table.title}
              title={table.title}
              subtitle={table.subtitle}
              rows={table.rows}
              widenFirstFix={table.widenFirstFix}
            />
          ))}
        </div>
        <div className="mt-[52px] flex flex-col justify-between gap-6 rounded-2xl bg-[#F5F9FC] p-6 xl:flex-row xl:items-center">
          <div className="min-w-0">
            <h3 className="text-24-medium leading-[1.5] text-primary">{data.closing.title}</h3>
            <p className="mt-3 max-w-[1011px] text-[clamp(16px,0.97vw,18px)] leading-[26px] text-paragraph">{data.closing.description}</p>
          </div>
          <div className="w-full shrink-0 xl:w-[312px]">
            <CustomButton text={data.closing.buttonText} href={data.closing.buttonHref} hideUrl={data.closing.buttonHideUrl} icon="/assets/images/icons/fullarrow.svg" bgButton="bg-primary" dark className="!w-full justify-center" />
          </div>
        </div>
      </div>
    </section>
  );
}
