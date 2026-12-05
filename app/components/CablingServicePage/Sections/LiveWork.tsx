import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { LiveWorkSectionData } from "../types";

export default function LiveWork({ data }: { data: LiveWorkSectionData }) {
  const ruleColumns = [
    data.rules.filter((_, index) => index % 2 === 0),
    data.rules.filter((_, index) => index % 2 === 1),
  ];

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-8 xl:grid-cols-2 xl:gap-[clamp(40px,4.42vw,82px)]">
        <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
        <div className="grid min-w-0 gap-8 sm:grid-cols-2 sm:gap-[clamp(24px,2.8vw,52px)]">
          {ruleColumns.map((rules, columnIndex) => (
            <ul key={columnIndex} className="flex min-w-0 flex-col gap-8">
              {rules.map((rule) => (
                <li
                  key={rule}
                  className="flex min-w-0 items-start gap-2 text-[clamp(16px,0.97vw,18px)] font-medium leading-[1.2] tracking-[-0.03em] text-paragraph"
                >
                  <Image
                    src="/assets/images/cable-rearrangement/live-work-check.svg"
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  {rule}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
