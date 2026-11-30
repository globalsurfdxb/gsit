import { Check, Info } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface Plan {
  tag: string; // e.g. "Included" or "Subscription"
  title: string;
  sub: string;
  items: string[];
  highlight?: boolean; // dark card, e.g. the plan that ships with the unit
}

export interface FeaturePlansData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  plans: Plan[];
  note?: { label: string; text: string };
}

interface Props {
  data: FeaturePlansData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

const DARK = "bg-linear-[143.49deg,#1a2e6e_3.29%,#2f5fd6_94.24%] text-white";

// Yeastar feature plans side by side, with an optional note underneath
export default function FeaturePlans({ data, variant, subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-3 md:grid-cols-3">
          {data.plans.map((p) => (
            <article
              key={p.title}
              className={`flex flex-col gap-4 rounded-2xl p-6 ${p.highlight ? DARK : "border border-[#efefef] bg-[#f6fbff]"}`}
            >
              <span
                className={`self-start rounded-full px-3 py-1 text-[12px] uppercase tracking-[0.08em] ${
                  p.highlight ? "border border-white/20 bg-white/15 text-white" : "border border-[#dce5f5] bg-white text-primary"
                }`}
              >
                {p.tag}
              </span>
              <h3 className={`text-[20px] font-medium leading-[1.35] tracking-[-0.03em] lg:text-[24px] ${p.highlight ? "text-white" : "text-[#111]"}`}>
                {p.title}
                <span className={`block text-16 font-normal tracking-normal ${p.highlight ? "text-white/70" : "text-paragraph"}`}>{p.sub}</span>
              </h3>
              <ul className={`grid gap-2.5 border-t pt-4 ${p.highlight ? "border-white/20" : "border-[#dde4f2]"}`}>
                {p.items.map((item) => (
                  <li key={item} className={`flex items-start gap-2.5 text-16 ${p.highlight ? "text-white/90" : "text-[#111]"}`}>
                    <Check className={`mt-1 size-4 flex-none ${p.highlight ? "text-[#b9cdff]" : "text-primary"}`} strokeWidth={2.2} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {data.note && (
          <div className="mt-3 flex items-start gap-3 rounded-2xl border border-[#e3e8f0] bg-white px-5 py-4">
            <span className="grid size-8 flex-none place-items-center rounded-full bg-[#eef4ff] text-primary">
              <Info className="size-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="text-[15px] leading-[1.6] text-paragraph">
              <b className="font-medium text-[#111]">{data.note.label}</b> {data.note.text}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
