import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface CapsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { value: string; title: string; text: string }[];
}

// Suggested DSM service limits: a white panel of figures on a tinted section
export default function CapsGrid({ data }: { data: CapsData }) {
  return (
    <section className="bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />

        {/* gap-px over a tinted background draws the dividers in every layout */}
        <div className="mt-52 grid gap-px overflow-hidden rounded-2xl border border-[#e3e8f0] bg-[#e3e8f0] min-[521px]:grid-cols-2 min-[900px]:grid-cols-3">
          {data.items.map((c) => (
            <div key={c.title} className="grid min-w-0 content-start gap-1.5 bg-white px-7 py-[26px]">
              <p className="text-[clamp(34px,2.6vw,46px)] font-normal leading-[1.05] tracking-[-0.04em] text-primary tabular-nums">{c.value}</p>
              <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111]">{c.title}</h3>
              <p className="text-[14.5px] text-paragraph">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
