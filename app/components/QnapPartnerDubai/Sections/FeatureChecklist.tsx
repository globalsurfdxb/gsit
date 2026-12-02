import { CircleCheck } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ChecklistData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { strong: string; text: string }[]; // strong: the bold lead-in, e.g. "Snapshots."
}

interface Props {
  data: ChecklistData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Feature checklist in two columns: a tick, a bold lead-in and one line
export default function FeatureChecklist({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <ul className="mt-52 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {data.items.map((item) => (
            <li key={item.strong} className="flex items-start gap-3 border-b border-[#e3e8f0] pb-4 text-16 text-paragraph lg:text-18">
              <CircleCheck strokeWidth={1.4} aria-hidden className="mt-[3px] size-5 flex-none text-primary" />
              <span>
                <strong className="font-medium text-[#111]">{item.strong}</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
