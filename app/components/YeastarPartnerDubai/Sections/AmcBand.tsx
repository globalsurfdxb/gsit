import LucideIcon from "@/app/components/common/LucideIcon";

export interface AmcData {
  icon: string;
  tag: string;
  strong: string;
  text: string;
}

// Tinted band under the project steps: support available after handover
export default function AmcBand({ data }: { data: AmcData }) {
  return (
    <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-5 md:flex-row md:items-center md:gap-6 md:px-7 md:py-6">
      <span className="grid size-[58px] flex-none place-items-center rounded-[10px] bg-white text-primary">
        <LucideIcon name={data.icon} className="size-6" strokeWidth={1.6} />
      </span>
      <div className="min-w-0">
        <p className="mb-1 text-[22px] leading-[1.3] tracking-[-0.02em] text-primary">{data.tag}</p>
        <p className="text-16 leading-[1.7] text-paragraph">
          <b className="font-semibold text-[#111]">{data.strong}</b> {data.text}
        </p>
      </div>
    </div>
  );
}
