/* eslint-disable @next/next/no-img-element */
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import { AmcHead, Linked, Section, type HeadData, type TextWithLinks } from "@/app/components/CctvAmc/Sections/parts";

// SIRA-approved CCTV sections with no shared equivalent: the photo + copy overview with its three asks,
// and the ten-step approval process grouped in three phases. Everything else on the page uses common/Sections.

/* ---------- Overview: photo + copy, then three numbered asks ---------- */
export interface OverviewData {
  tag: string;
  heading: string;
  highlightLast: number;
  image: string;
  alt: string;
  paragraphs: TextWithLinks[];
  listTitle: string;
  items: { title: string; text: string }[];
}

export function Overview({ data }: { data: OverviewData }) {
  return (
    <Section id="overview">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <figure className="overflow-hidden rounded-2xl bg-[#f2f2f9]">
          <img src={data.image} alt={data.alt} width={1200} height={669} loading="lazy" className="block h-auto w-full" />
        </figure>
        <div>
          <SectionTag text={data.tag} />
          <div className="mt-4 xl:mt-6.5">
            <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
          </div>
          {data.paragraphs.map((p, i) => (
            <p key={i} className={`mt-4 text-18 ${i === 0 ? "font-medium text-primary" : "text-paragraph"}`}>
              <Linked value={p} />
            </p>
          ))}
        </div>
      </div>
      <h3 className="mt-52 text-[22px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{data.listTitle}</h3>
      <div className="mt-5 grid gap-3 md:grid-cols-3 md:gap-6">
        {data.items.map((it, i) => (
          <div key={it.title} className="flex gap-4 rounded-2xl border border-[#efefef] bg-[#fafafd] p-6">
            <span aria-hidden="true" className="text-[28px] leading-none font-medium text-[#c7d9fb]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h4 className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">{it.title}</h4>
              <p className="mt-2 text-[16px] leading-[1.55] text-paragraph 3xl:text-18">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Approval process: three phases of numbered steps ---------- */
export interface ProcessData {
  head: HeadData;
  receiveLabel: string;
  siraLabel: string;
  phases: {
    label: string;
    title: string;
    note: string;
    steps: { title: string; text: TextWithLinks; receive: string; sira?: boolean }[];
  }[];
}

export function Process({ data }: { data: ProcessData }) {
  // Step numbers run on across the phases
  const starts = data.phases.map((_, i) => data.phases.slice(0, i).reduce((sum, p) => sum + p.steps.length, 0));
  return (
    <Section id="process">
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-6">
        {data.phases.map((ph, pi) => (
          <div key={ph.label} className="grid gap-4 rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd] p-4 md:p-6 xl:grid-cols-[260px_1fr] xl:gap-6">
            <div className="rounded-xl bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] p-6 text-white">
              <span className="text-[13px] tracking-[0.02em] text-white/80 uppercase">{ph.label}</span>
              <h3 className="mt-2 text-[24px] leading-[1.3] font-medium tracking-[-0.03em]">{ph.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.5] text-white/90">{ph.note}</p>
            </div>
            <ol className="grid gap-3 md:grid-cols-2">
              {ph.steps.map((s, si) => {
                const n = starts[pi] + si + 1;
                return (
                  <li key={s.title} className="flex flex-col gap-2.5 rounded-xl border border-[#efefef] bg-white p-5">
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-[15px] font-medium text-white">
                        {String(n).padStart(2, "0")}
                      </span>
                      {s.sira && (
                        <span className="rounded-full bg-[#fff4e0] px-2.5 py-1 text-[12px] tracking-[0.02em] text-[#8a5a00] uppercase">{data.siraLabel}</span>
                      )}
                    </div>
                    <h4 className="text-[19px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">{s.title}</h4>
                    <p className="text-[16px] leading-[1.55] text-paragraph">
                      <Linked value={s.text} />
                    </p>
                    <p className="mt-auto border-t border-[#efefef] pt-2.5 text-[15px] leading-[1.5] text-paragraph">
                      <b className="font-medium text-[#242e37]">{data.receiveLabel}</b> {s.receive}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
