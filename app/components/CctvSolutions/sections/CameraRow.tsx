import type { CSSProperties } from "react";
import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface CameraRowData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  types: { title: string; description: string; image: string; alt?: string; width: number }[];
  detail: {
    title: string;
    description: string;
    levels: { value: string; title: string; description: string }[];
  };
}

// "Camera range": a scrollable row of camera types with cut-out photos, then the
// IEC 62676-4 detail levels (px/m), each with a small dashed bar showing its level.
export default function CameraRow({ data }: { data: CameraRowData }) {
  const { detail } = data;
  const steps = detail.levels.length;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="subtitle" subtitleClass="max-w-[90ch]" />

        {/* Camera types: one row, scrolls sideways on small screens */}
        <div
          role="region"
          aria-label="Camera types"
          tabIndex={0}
          className="mt-6 grid snap-x snap-proximity grid-flow-col auto-cols-[calc((100%-10px)/2.2)] md:auto-cols-[calc((100%-20px)/3.2)] lg:auto-cols-[calc((100%-3*clamp(10px,1.3vw,24px))/4.2)] xl:grid-flow-row xl:auto-cols-auto xl:grid-cols-6 gap-2.5 overflow-x-auto border-b border-[#CCCCCC] pb-[22px] lg:mt-[42px] lg:gap-[clamp(10px,1.3vw,24px)]"
        >
          {data.types.map((t) => (
            <article key={t.title} className="snap-start px-1 lg:px-[clamp(4px,0.8vw,14px)]">
              <figure className="relative m-0 mb-3 h-[82px] overflow-hidden">
                <Image
                  src={t.image}
                  alt={t.alt ?? ""}
                  width={t.width}
                  height={82}
                  className="absolute left-0 top-1/2 h-auto max-w-full -translate-y-1/2"
                  style={{ width: t.width }}
                />
              </figure>
              <h3 className="mb-3 text-24 font-medium tracking-[-0.035em] text-primary !leading-[1.2]">{t.title}</h3>
              <p className="text-18 text-paragraph">{t.description}</p>
            </article>
          ))}
        </div>

        {/* Detail levels */}
        <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-[34%_1fr] xl:gap-[2%]">
          <div className="xl:max-w-[475px]">
            <h3 className="mb-3 text-24 font-medium tracking-[-0.035em] text-primary !leading-[1.2]">{detail.title}</h3>
            <p className="text-18 text-paragraph">{detail.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
            {detail.levels.map((l, i) => (
              <div key={l.title} className="flex flex-col rounded-xl bg-[#FBFBFB] p-[13px] text-16 leading-[1.2] text-paragraph md:p-[22px]">
                <span className="text-primary">{l.value}</span>
                <h3 className="my-1 text-24 font-medium tracking-[-0.035em] text-primary">{l.title}</h3>
                <p className="mb-4">{l.description}</p>
                <i
                  aria-hidden="true"
                  className="mt-auto block h-0.5 w-[55px] bg-[repeating-linear-gradient(90deg,transparent_0_12px,#FBFBFB_12px_14px),linear-gradient(to_right,var(--color-primary,#12499e)_var(--level),#CCCCCC_var(--level))]"
                  style={{ "--level": `${((i + 1) / steps) * 100}%` } as CSSProperties}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
