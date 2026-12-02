import { Check, ChevronDown } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface Plan {
  title: string;
  text: string;
  rows: { label: string; value: string }[];
  button: { text: string; href: string };
  dark?: boolean; // the highlighted plan
}

export type CompareRow = { group: string } | { label: string; values: string[] };

export interface PlanCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  plans: Plan[];
  // Collapsible table under the cards: one column per plan. A row with only `group` is a group heading.
  // Values "✓" and "–" show as included / not included.
  compare?: { title: string; featureLabel: string; rows: CompareRow[]; note?: string };
}

interface Props {
  id?: string; // anchor for in-page links, e.g. "Compare AMC plans" in the hero
  data: PlanCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

const LIGHT = "bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)]";
const cell = (v: string) =>
  v === "✓" ? (
    <>
      <Check strokeWidth={1.6} aria-hidden className="size-5 text-primary" />
      <span className="sr-only">Included</span>
    </>
  ) : v === "–" ? (
    <>
      <span aria-hidden className="text-paragraph/50">–</span>
      <span className="sr-only">Not included</span>
    </>
  ) : (
    v
  );

const DARK = "bg-linear-[145deg,#1a3585_0%,#0b4cf5_100%] shadow-[0_16px_32px_rgba(17,74,159,0.18)]";

// AMC plans side by side, each with its key figures and a quote button, then an optional full comparison
export default function PlanCards({ id, data, variant, subtitleClass }: Props) {
  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {data.plans.map((p) => (
            <article key={p.title} className={`flex min-w-0 flex-col rounded-2xl p-6 ${p.dark ? DARK : LIGHT}`}>
              <h3 className={`text-24 font-normal tracking-[-0.02em] ${p.dark ? "text-white" : "text-primary"}`}>{p.title}</h3>
              <p className={`mt-4 text-18 ${p.dark ? "text-white" : "text-paragraph"}`}>{p.text}</p>
              <dl className={`mt-5 grid gap-4 border-y py-5 ${p.dark ? "border-white/60" : "border-[#d3d3d3]"}`}>
                {p.rows.map((r) => (
                  <div key={r.label} className="flex items-baseline justify-between gap-4">
                    <dt className={`text-18 ${p.dark ? "text-white/60" : "text-paragraph"}`}>{r.label}</dt>
                    <dd className={`text-right text-18 ${p.dark ? "text-white" : "text-primary"}`}>{r.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto pt-6">
                <CustomButton text={p.button.text} icon="" bgButton="bg-white" dark={false} href={p.button.href} />
              </div>
            </article>
          ))}
        </div>

        {data.compare && (
          <details className="group mt-52 rounded-2xl bg-bgF5F9FC">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 [&::-webkit-details-marker]:hidden">
              <span className="text-24 font-normal tracking-[-0.02em] text-primary">{data.compare.title}</span>
              <ChevronDown strokeWidth={1.2} aria-hidden className="size-6 flex-none text-primary transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <div className="overflow-x-auto px-6 pb-6">
              <table className="w-full min-w-[560px] border-collapse text-left text-18">
                <thead>
                  <tr className="border-b border-[#d3d3d3]">
                    <th scope="col" className="py-3 pr-4 font-medium text-[#111]">{data.compare.featureLabel}</th>
                    {data.plans.map((p) => (
                      <th key={p.title} scope="col" className="py-3 pr-4 font-medium text-primary">{p.title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.compare.rows.map((r) =>
                    "group" in r ? (
                      <tr key={r.group}>
                        <th scope="colgroup" colSpan={data.plans.length + 1} className="pb-2 pt-7 text-[15px] font-medium uppercase tracking-[0.06em] text-primary">
                          {r.group}
                        </th>
                      </tr>
                    ) : (
                      <tr key={r.label} className="border-b border-[#e3e8f0]">
                        <th scope="row" className="py-3 pr-4 font-normal text-paragraph">{r.label}</th>
                        {r.values.map((v, i) => (
                          <td key={i} className="py-3 pr-4 text-[#111]">{cell(v)}</td>
                        ))}
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
              {data.compare.note && <p className="mt-5 text-[15px] text-paragraph">{data.compare.note}</p>}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}
