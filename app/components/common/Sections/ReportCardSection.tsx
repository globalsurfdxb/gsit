import { CircleCheck } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ReportCardSectionData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  checks: string[]; // ticked points under the copy, two per row
  report: {
    title: string; // e.g. "Copper Cabling Test Report"
    subtitle: string; // e.g. "Example layout · Cat6A permanent link"
    status: string; // pill in the corner, e.g. "Pass"
    rows: { label: string; result: string }[]; // numbered 01, 02... in order
  };
}

interface Props {
  data: ReportCardSectionData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Copy and a checklist on the left; an illustrative, slightly tilted test report card on the right
// (e.g. "Installed Right. Tested to Perform." on the structured cabling page)
export default function ReportCardSection({ data, variant = "subtitle", subtitleClass }: Props) {
  const { report } = data;
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-10">
            {data.checks.map((c) => (
              <li key={c} className="flex items-center gap-3 text-16 text-paragraph lg:text-18">
                <span aria-hidden="true" className="grid size-5 flex-none place-items-center rounded-full bg-primary">
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                    <path d="M0.75 2.75L2.75 4.75L6.75 0.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Report card: two pale layers behind, the card itself tilted slightly */}
        <figure className="relative mx-auto w-full max-w-[740px] px-2 py-4 sm:px-4">
          <div aria-hidden="true" className="absolute inset-x-4 inset-y-6 -rotate-[1.5deg] rounded-2xl bg-[#e3ecfb] sm:inset-x-6" />
          <div aria-hidden="true" className="absolute inset-x-3 inset-y-5 rotate-[0.5deg] rounded-2xl bg-[#eef3fc] sm:inset-x-5" />
          <div className="relative rotate-[2deg] rounded-2xl border border-[#e3e8f0] bg-white p-5 shadow-[0_16px_32px_-12px_rgba(17,74,159,0.25)] sm:p-7 motion-reduce:rotate-0">
            <div className="flex items-start justify-between gap-4">
              <figcaption>
                <p className="text-[20px] tracking-[-0.02em] text-primary lg:text-24">{report.title}</p>
                <p className="mt-1 text-[15px] text-paragraph lg:text-16">{report.subtitle}</p>
              </figcaption>
              <span className="flex flex-none items-center gap-2 rounded-xl bg-[#0a6b2e] px-4 py-2.5 text-16 text-white lg:text-[20px]">
                <CircleCheck strokeWidth={1.6} aria-hidden className="size-5" />
                {report.status}
              </span>
            </div>
            <ol className="mt-4">
              {report.rows.map((r, i) => (
                <li key={r.label} className="flex items-end justify-between gap-4 border-b border-dashed border-[#9aa3b2] py-4 last:border-b-0">
                  <span className="flex items-baseline gap-3 text-16 text-[#333] lg:text-18">
                    <span className="text-[20px] text-paragraph">{String(i + 1).padStart(2, "0")}</span>
                    {r.label}
                  </span>
                  <span className="text-[20px] text-[#0a7a1e] lg:text-[22px]">{r.result}</span>
                </li>
              ))}
            </ol>
          </div>
        </figure>
      </div>
    </section>
  );
}
