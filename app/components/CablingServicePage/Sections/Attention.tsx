import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import type { AttentionSectionData } from "../types";

export default function Attention({ data }: { data: AttentionSectionData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-8 xl:grid-cols-[minmax(0,0.738fr)_minmax(0,1fr)] xl:gap-[clamp(40px,4.42vw,82px)]">
        <div className="min-w-0">
          <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          <div className="mt-8 xl:mt-[42px]">
            <CustomButton
              text={data.button.text}
              href={data.button.href}
              icon="/assets/images/icons/fullarrow.svg"
              bgButton="bg-primary"
              dark
              hideUrl={data.button.hideUrl}
            />
          </div>
        </div>
        <div className="grid min-w-0 gap-x-4 gap-y-4 sm:grid-cols-2">
          {data.items.map(([text, label]) => (
            <div key={text} className="flex min-w-0 items-start gap-2 lg:gap-4 pb-3 md:pb-6">
              <span aria-hidden="true" className="mt-2 size-[10px] shrink-0 bg-primary" />
              <div className="flex min-w-0 flex-col items-start gap-2">
                <p className="text-[clamp(16px,0.97vw,18px)] leading-[26px] text-paragraph">{text}</p>
                <span
                  className={`inline-flex rounded-2xl text-[14px] leading-[26px] ${
                    label === "Repair"
                      ? "bg-[#fff4dd] px-4 text-[#a97400]"
                      : label === "Maintenance"
                        ? "bg-[#e0e7e3] px-4 text-[#00381d]"
                        : "bg-[#ebf3ff] px-2 text-primary"
                  }`}
                >
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
