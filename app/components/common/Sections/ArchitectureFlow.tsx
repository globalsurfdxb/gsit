import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { ListCard, type ListCardItem } from "./ListCards";
import { ServiceCard, type ServiceItem } from "./ServicesGrid";

export interface ArchitectureData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  label: string; // what the diagram shows, for screen readers
  source: ListCardItem; // where things are now
  link: { title: string; text: string }; // the connection between them
  target: { kicker: string; title: string; parts: { title: string; text: string }[] }; // what is built, as small tiles
  data: ServiceItem[]; // icon cards under the diagram
}

interface Props {
  data: ArchitectureData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Source → connection → target diagram built from cards, with icon cards underneath
export default function ArchitectureFlow({ data, variant, subtitleClass }: Props) {
  const { source, link, target } = data;
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div role="group" aria-label={data.label} className="mt-52 grid items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_220px_minmax(0,1.5fr)]">
          <ListCard item={source} />

          <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-[#ebf2fd] bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-[22px] text-center">
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-7 rotate-90 text-primary lg:rotate-0" />
            <h3 className="text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111]">{link.title}</h3>
            <p className="text-[14.5px] text-paragraph">{link.text}</p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[#c7d9fb] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-[22px]">
            <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-primary">{target.kicker}</span>
            <h3 className="text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111]">{target.title}</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {target.parts.map((p) => (
                <div key={p.title} className="min-w-0 rounded-xl border border-[#e3e8f0] bg-white px-3.5 py-3">
                  <b className="block text-[15px] font-medium text-[#111]">{p.title}</b>
                  <span className="mt-0.5 block text-[14px] leading-normal text-paragraph">{p.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {data.data.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
