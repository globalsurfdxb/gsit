import { Shell } from "@/app/components/common/Sections/Solution/ui";
import type { Head } from "../types";

export interface PlanningFactorsData {
  id?: string;
  head: Head;
  items: { title: string; text: string }[];
}

// What decides the right model: label / text pairs, two to a row on wider screens, each over a rule
export default function PlanningFactors({ data }: { data: PlanningFactorsData }) {
  return (
    <Shell id={data.id} head={data.head}>
      <dl className="m-0 mt-8 grid gap-x-10 md:grid-cols-2 lg:mt-12">
        {data.items.map((f) => (
          <div key={f.title} className="border-b border-[#e3e8f0] py-4 lg:py-5">
            <dt className="text-20 font-medium leading-[1.4] tracking-[-0.01em] text-primary lg:text-[22px]">{f.title}</dt>
            <dd className="m-0 mt-1 text-18 text-paragraph">{f.text}</dd>
          </div>
        ))}
      </dl>
    </Shell>
  );
}
