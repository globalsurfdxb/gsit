import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ToolsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { title: string; text: string }[]; // hypervisors or DSM tools, two per row
  checks: string[]; // tick list beside them
}

// Virtualization and backup: platform or tool cards on the left, a tick list on the right
export default function ToolsSplit({ data }: { data: ToolsData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />

        <div className="mt-52 grid items-start gap-6 min-[1100px]:grid-cols-2">
          <div className="grid gap-3 min-[521px]:grid-cols-2">
            {data.items.map((it) => (
              <div key={it.title} className="grid min-w-0 gap-1.5 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-6 py-[22px]">
                <h3 className="text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111]">{it.title}</h3>
                <p className="text-[14.5px] text-paragraph">{it.text}</p>
              </div>
            ))}
          </div>

          <ul className="grid gap-3 rounded-2xl border border-[#efefef] bg-[#fcfcfc] px-[26px] py-6">
            {data.checks.map((c) => (
              <li key={c} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2.5 text-[15.5px] text-[#111]">
                <span className="grid size-7 place-items-center rounded-full bg-[#eef5ff] text-primary">
                  <Check strokeWidth={1.5} className="size-4" aria-hidden />
                </span>
                <span className="pt-0.5">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
