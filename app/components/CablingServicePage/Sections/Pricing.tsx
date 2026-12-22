import CustomButton from "@/app/components/common/CustomButton";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { PricingSectionData } from "../types";

export default function Pricing({ data }: { data: PricingSectionData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid gap-8 xl:grid-cols-2 xl:gap-[clamp(32px,2.8vw,52px)]">
        <div className="2xl:sticky lg:top-10 min-w-0">
          <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          <div className="mt-6 lg:mt-8">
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
        <div className="grid min-w-0 sm:grid-cols-2">
          {data.factors.map(([number, title, description]) => (
            <article
              key={number}
              className={`flex min-h-[220px] flex-col justify-between p-6 sm:min-h-[220px] xl:h-[264px] ${
                Number(number) % 2 === 1 ? "sm:border-r sm:border-[#D3D3D3]" : ""
              } ${
                Number(number) <= 2
                  ? "border-b border-[#D3D3D3]"
                  : Number(number) === 3
                    ? "border-b border-[#D3D3D3] sm:border-b-0"
                    : ""
              }`}
            >
              <p className="text-[clamp(36px,2.37vw,44px)] font-medium leading-[36px] tracking-[-0.03em] text-[#C2DAFF]">
                {number}
              </p>
              <div className="flex flex-col gap-4">
                <h3 className="text-24-medium leading-[1.5] text-primary">{title}</h3>
                <p className="text-[clamp(16px,0.97vw,18px)] leading-[26px] text-[#A9A9A9]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
