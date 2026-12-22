import type { ReactNode } from "react";
import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ChecklistColumnsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead?: string;
  columns: { title: string; items: string[]; dark?: boolean }[]; // dark: navy column (e.g. "In an Occupied Home")
}

interface Props {
  data: ChecklistColumnsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  ticks?: boolean; // a tick before each line (large home Wi-Fi project types)
  id?: string;
  children?: ReactNode; // blocks under the columns, e.g. a call-to-action band
}

// Side-by-side checklists in white cards on a light panel, each line separated by a rule
// (e.g. "New Site Readiness & Go-Live Checks" on the IT relocation page)
export default function ChecklistColumns({ data, variant = "subtitleBorder", subtitleClass, ticks, id, children }: Props) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-4 rounded-2xl bg-[#F5F9FC] p-3 md:grid-cols-2 lg:gap-6 lg:p-4">
          {data.columns.map((col) => (
            <div
              key={col.title}
              className={`min-w-0 rounded-xl px-4 py-2 lg:px-6 ${col.dark ? "bg-[linear-gradient(135deg,#1a2e6e_0%,#1a3fa0_100%)]" : "bg-white"}`}
            >
              <h3 className={`border-b py-4 text-18 font-medium lg:text-20 ${col.dark ? "border-white/20 text-white" : "border-[#D3D3D3] text-paragraph"}`}>{col.title}</h3>
              <ul>
                {col.items.map((item) => (
                  <li
                    key={item}
                    className={`border-b py-4 text-16 last:border-b-0 lg:text-18 ${ticks ? "flex items-start gap-3.5" : ""} ${
                      col.dark ? "border-white/14 text-[#eef3ff]" : "border-[#EBEBEB] text-paragraph"
                    }`}
                  >
                    {ticks && (
                      <span className={`mt-1 grid size-4 shrink-0 place-items-center rounded-full ${col.dark ? "bg-white/14 text-white" : "bg-[#E8EDF6] text-primary"}`}>
                        <Check aria-hidden="true" strokeWidth={3} className="size-2.5" />
                      </span>
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}
