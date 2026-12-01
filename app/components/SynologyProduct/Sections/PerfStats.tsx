"use client";

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { useSyncedModel } from "@/app/components/common/Sections/ModelSync";

export interface PerfStat {
  value: string;
  unit: string;
  label: string;
  byModel?: Record<string, string>; // value per model on two-model pages; follows the model picked in the hero
}

export interface PerfData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  stats: PerfStat[];
  // Optional bar chart under the figures, e.g. gains over the previous model
  gain?: { title: string; bars: { label: string; width: string; value: string }[] };
}

// Tested performance figures: large numbers with their unit and a caption
export default function PerfStats({ data }: { data: PerfData }) {
  const models = Object.keys(data.stats.find((s) => s.byModel)?.byModel ?? {});
  const [model] = useSyncedModel(models);

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />

        <div className={`mt-52 grid gap-3 min-[521px]:grid-cols-2 ${data.stats.length === 3 ? "min-[1100px]:grid-cols-3" : "min-[1100px]:grid-cols-4"}`}>
          {data.stats.map((s) => (
            <div key={s.label} className="flex min-w-0 flex-col gap-2.5 rounded-2xl bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] p-6">
              <p className="text-[clamp(38px,3.2vw,56px)] font-normal leading-none tracking-[-0.04em] text-primary tabular-nums">
                {(model && s.byModel?.[model]) || s.value}
                <small className="ml-1.5 text-[0.36em] tracking-normal text-paragraph">{s.unit}</small>
              </p>
              <p className="text-[15px] leading-normal text-paragraph">{s.label}</p>
            </div>
          ))}
        </div>

        {data.gain && (
          <div className="mt-4 rounded-2xl border border-[#efefef] bg-[#fcfcfc] px-6 py-[22px]">
            <p className="mb-3.5 text-[12px] uppercase tracking-[0.06em] text-paragraph">{data.gain.title}</p>
            <div className="grid gap-x-10 gap-y-3 min-[1100px]:grid-cols-2">
              {data.gain.bars.map((b) => (
                <div
                  key={b.label}
                  className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3.5 text-[14.5px] min-[521px]:grid-cols-[170px_minmax(0,1fr)_112px]"
                >
                  <span className="text-[#111]">{b.label}</span>
                  <i aria-hidden="true" className="relative col-span-full row-start-2 block h-2 overflow-hidden rounded-lg bg-[#eef5ff] min-[521px]:col-span-1 min-[521px]:row-start-auto">
                    <span className="absolute inset-y-0 left-0 rounded-lg bg-primary" style={{ width: b.width }} />
                  </i>
                  <b className="whitespace-nowrap text-right font-medium text-primary">{b.value}</b>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
