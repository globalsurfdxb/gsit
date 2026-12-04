import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface SecurityPrivacyData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  columns: { title: string; items: { title: string; description: string }[] }[];
}

// "Security & privacy": how we harden the camera network and protect privacy, as two checklist cards.
export default function SecurityPrivacy({ data }: { data: SecurityPrivacyData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="subtitle" subtitleClass="" />

        <div className="  grid grid-cols-1 gap-5   mt-52 lg:grid-cols-2 2xl:mt-14 2xl:gap-8">
          {data.columns.map((col) => (
            <div
              key={col.title}
              className="rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4  lg:p-5"
            >
              <h3 className="border-b border-[#D3D3D3] pb-4 text-24 font-medium tracking-[-3%] text-primary">
                {col.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-4 lg:gap-5">
                {col.items.map((it) => (
                  <li key={it.title} className="flex items-start gap-3 text-18 text-paragraph">
                    <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-primary 3xl:mt-1">
                      <Check className="size-3 text-white" strokeWidth={3} />
                    </span>
                    <span>
                      <span className="text-primary">{it.title}</span> {it.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
