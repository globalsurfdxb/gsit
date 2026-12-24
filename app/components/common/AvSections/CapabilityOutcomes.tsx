import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { keepCaseWords } from "@/app/components/common/KeepCase";

export interface CapabilityOutcomesData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  cards: { cap: string; title: string; text: string; outcome: string }[];
  platforms: { label: string; items: string[] }; // "Works with" strip under the cards
}

interface Props {
  data: CapabilityOutcomesData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  id?: string; // section anchor, default "capabilities"
}

// Capabilities and outcomes: each card names a capability, what it does and the outcome it gives; then a "Works with"
// strip of platforms (crisis room and command and control center pages)
export default function CapabilityOutcomes({ data, variant = "defaultBorder", subtitleClass, id = "capabilities" }: Props) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-4 md:grid-cols-2 md:gap-[30px] xl:grid-cols-3">
          {data.cards.map((c) => (
            <div
              key={c.title}
              className="flex flex-col gap-3.5 rounded-2xl border border-[#D3D3D3] p-[26px] transition-colors duration-300 hover:border-primary"
            >
              <span className="text-[14px] uppercase tracking-[0.06em] text-paragraph">{keepCaseWords(c.cap)}</span>
              <h3 className="text-24 font-medium leading-[1.3] tracking-[-0.03em] text-primary">{c.title}</h3>
              <p className="text-[17px] leading-[1.55] text-paragraph">{c.text}</p>
              <p className="mt-auto flex items-start gap-2.5 border-t border-[#D3D3D3] pt-3.5 text-16 text-[#2b2b2b]">
                <Check aria-hidden="true" strokeWidth={2} className="mt-[3px] size-[18px] shrink-0 text-primary" />
                {c.outcome}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-[#F6F4F2] px-[26px] py-[22px] lg:flex-row lg:items-center lg:gap-6">
          <span className="shrink-0 text-[14px] uppercase tracking-[0.06em] text-paragraph">{keepCaseWords(data.platforms.label)}</span>
          <ul className="flex flex-wrap gap-2.5">
            {data.platforms.items.map((p) => (
              <li key={p} className="rounded-full border border-[#D3D3D3] bg-white px-4 py-2 text-[15px] text-primary">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
