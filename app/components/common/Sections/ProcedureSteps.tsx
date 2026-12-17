import type { ReactNode } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface StepItem {
  title: string;
  text: string;
  highlight?: boolean;
  receive?: { label: string; text: string }; // deliverable line under a rule, e.g. "You receive: ..."
}

export interface ProcedureDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: StepItem[];
}

interface Props {
  data: ProcedureDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  children?: ReactNode; // extra content under the steps, e.g. an after-handover band
  columns?: 3 | 5; // steps per row on wide screens (default 5)
}

export default function ProcedureSteps({ data, variant, subtitleClass, children, columns = 5 }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <ol className={`mt-52 grid list-none gap-3 p-0 md:grid-cols-2 ${columns === 3 ? "xl:grid-cols-3" : "xl:grid-cols-5"}`}>
          {data.data.map((step, i) => (
            <li
              key={i}
              className={`flex min-w-0 flex-col gap-2.5 rounded-2xl border p-4 lg:p-[22px] border-[#efefef] bg-white group hover:border-[#c7d9fb] hover:bg-linear-to-b hover:from-[#f2f2f9] hover:to-[#f3f6ff] `}
            >
              <span
                className={`text-[40px] font-bold leading-none tracking-[-0.03em] text-[#dae7f0] group-hover:text-primary group hover:drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] `}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-18 font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{step.title}</h3>
              {step.text && <p className="text-18 text-paragraph">{step.text}</p>}
              {step.receive && (
                <p className="mt-auto border-t border-[#e3e8f0] pt-3 text-[14px] text-paragraph">
                  <b className="font-medium text-[#111]">{step.receive.label}</b> {step.receive.text}
                </p>
              )}
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  );
}
