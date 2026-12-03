"use client";

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import ModelSwitch, { useModel, type ModelOption } from "./ModelSwitch";

export interface RadioBand {
  band: string; // e.g. "60 GHz"
  role?: string; // e.g. "Main radio", "Low Band"
  mimo?: string; // chip beside the band, e.g. "2 × 2 DL MU-MIMO"
  rate: string; // e.g. "1.7 Gbps"
  rateLabel: string; // e.g. "Max. data rate"
  use: string; // what this radio does
  specs: { label: string; value: string }[];
  main?: boolean; // highlighted card (the lead radio)
}

export interface RadioBandsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  bands: RadioBand[]; // single-model pages
  variants?: (ModelOption & { bands: RadioBand[] })[]; // multi-model pages: one set of cards per model
  note?: string; // small print under the cards
}

interface Props {
  data: RadioBandsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Full literal class strings so Tailwind picks them up
const cols: Record<number, string> = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-2 xl:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" };

// One card per radio with its headline data rate and key figures (Ubiquiti product pages, "Radio Performance")
export default function RadioBands({ data, variant = "defaultBorder", subtitleClass }: Props) {
  const models = data.variants ?? [];
  const model = useModel(models);
  const bands = models.length ? models.find((m) => m.value === model)?.bands ?? models[0].bands : data.bands;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        {models.length > 1 && <ModelSwitch models={models} className="mt-6 lg:mt-8" />}
        <div className={`grid gap-4 lg:gap-6 ${models.length > 1 ? "mt-5" : "mt-52"} ${cols[bands.length] ?? cols[4]}`}>
          {bands.map((b) => (
            <article
              key={`${b.band}-${b.role ?? ""}`}
              className={`flex min-w-0 flex-col gap-4 rounded-2xl border p-5 lg:p-7 ${
                b.main ? "border-[#c7d9fb] bg-linear-to-b from-[#f2f6ff] to-white" : "border-[#e5e5e5] bg-white"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-24 font-medium tracking-[-3%] text-[#1a1a1a]">
                  {b.band}
                  {b.role && <small className="mt-1 block text-16 font-normal tracking-normal text-paragraph">{b.role}</small>}
                </h3>
                {b.mimo && <span className="rounded bg-bgF5F9FC px-2 py-1 text-[13px] text-primary">{b.mimo}</span>}
              </div>
              <p className="flex flex-col">
                <b className="text-[clamp(28px,1.6vw_+_14px,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-primary">{b.rate}</b>
                <span className="mt-1 text-14 text-paragraph">{b.rateLabel}</span>
              </p>
              <p className="text-16 text-paragraph lg:text-18">{b.use}</p>
              <dl className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 border-t border-[#e3e8f0] text-[14.5px]">
                {b.specs.map((s) => (
                  <div key={s.label} className="contents">
                    <dt className="border-b border-[#eef1f5] py-2.5 text-paragraph">{s.label}</dt>
                    <dd className="m-0 border-b border-[#eef1f5] py-2.5 text-right text-[#1a1a1a]">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        {data.note && <p className="mt-5 text-14 text-paragraph lg:mt-6">{data.note}</p>}
      </div>
    </section>
  );
}
