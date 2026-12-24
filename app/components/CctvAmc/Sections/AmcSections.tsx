/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CustomButton from "@/app/components/common/CustomButton";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";
import { AmcHead, Chip, Linked, MarkList, RoleCard, Section, type HeadData, type TextWithLinks } from "./parts";

// The CCTV AMC page sections, laid out as in the handoff (cctv-amc-services-dubai.html)

/* ---------- Maintenance work: photo + 2x2 cards ---------- */
export interface MaintenanceData {
  head: HeadData;
  image: string;
  alt: string;
  cards: { icon: string; title: string; text: string; points: string[] }[];
}

export function Maintenance({ data }: { data: MaintenanceData }) {
  return (
    <Section id="cctv-maintenance">
      <AmcHead data={data.head} />
      <div className="mt-52 grid items-stretch gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
        <div className="min-h-[280px] overflow-hidden rounded-2xl bg-[#f2f2f9]">
          <img src={data.image} alt={data.alt} loading="lazy" className="block h-full w-full object-cover object-[62%_45%]" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {data.cards.map((c) => (
            <article key={c.title} className="flex flex-col gap-3 rounded-2xl border border-[#efefef] bg-white p-6">
              <Chip icon={c.icon} small />
              <h3 className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">{c.title}</h3>
              <p className="text-[16px] leading-[1.55] text-paragraph 3xl:text-18">{c.text}</p>
              <MarkList items={c.points} />
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- What's included: 6 cards (first dark) + agreed / not covered boxes ---------- */
export interface InclusionsData {
  head: HeadData;
  items: { icon: string; title: string; text: string }[];
  agreed: { label: string; title: string; items: string[] };
  excluded: { label: string; title: string; items: string[]; note: string };
}

export function Inclusions({ data }: { data: InclusionsData }) {
  return (
    <Section id="amc-coverage">
      <AmcHead data={data.head} />
      <ul className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {data.items.map((it, i) => (
          <li key={it.title}>
            <RoleCard icon={it.icon} title={it.title} text={it.text} dark={i === 0} />
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-6">
        <div className="rounded-2xl border border-[#e9e9e9] bg-white p-6 md:p-8">
          <span className="inline-flex rounded-full bg-[#eef5ff] px-3 py-1 text-[13px] tracking-[0.02em] text-primary uppercase">{data.agreed.label}</span>
          <h3 className="mt-3.5 mb-3 text-[22px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{data.agreed.title}</h3>
          <MarkList items={data.agreed.items} />
        </div>
        <div className="rounded-2xl border border-[#e9e9e9] bg-[#fafafd] p-6 md:p-8">
          <span className="inline-flex rounded-full bg-[#fdecec] px-3 py-1 text-[13px] tracking-[0.02em] text-[#c40000] uppercase">{data.excluded.label}</span>
          <h3 className="mt-3.5 mb-3 text-[22px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{data.excluded.title}</h3>
          <MarkList items={data.excluded.items} kind="cross" />
          <small className="mt-3.5 block text-[14px] text-[#6d6d6d]">{data.excluded.note}</small>
        </div>
      </div>
    </Section>
  );
}

// Card CTA: shortText is shown only when the full label would wrap (CustomButton measures it)
type CtaButton = { text: string; shortText?: string; href: string };

/* ---------- Plans: comprehensive (dark) vs non-comprehensive ---------- */
export interface PlansData {
  head: HeadData;
  plans: { main?: boolean; title: string; text: string; rows: { label: string; value: string }[]; button: CtaButton }[];
}

export function Plans({ data }: { data: PlansData }) {
  return (
    <Section id="amc-options">
      <AmcHead data={data.head} />
      <div className="mt-52 grid items-stretch gap-3 md:grid-cols-2 md:gap-6">
        {data.plans.map((p) => (
          <article
            key={p.title}
            className={`flex flex-col gap-4 rounded-2xl p-6 md:p-8 ${
              p.main
                ? "bg-[linear-gradient(126.83deg,#1a2e6e_3.29%,#4578ff_120%)] text-white shadow-[-16px_16px_25px_0_#00000024]"
                : "border border-[#e8e8e8] bg-[#f8f9fd]"
            }`}
          >
            <h3 className={`text-[24px] leading-[1.4] font-medium tracking-[-0.03em] ${p.main ? "text-white" : "text-primary"}`}>{p.title}</h3>
            <p className={`text-[16px] leading-[1.55] ${p.main ? "text-white" : "text-paragraph"}`}>{p.text}</p>
            <dl className="grid">
              {p.rows.map((r) => (
                <div
                  key={r.label}
                  className={`grid gap-1 border-t py-3.5 md:grid-cols-[180px_1fr] md:gap-4 ${p.main ? "border-white/20" : "border-[#e8e8e8]"}`}
                >
                  <dt className={`text-[16px] font-medium ${p.main ? "text-white" : "text-[#242e37]"}`}>{r.label}</dt>
                  <dd className={`text-[16px] leading-[1.5] ${p.main ? "text-white/90" : "text-paragraph"}`}>{r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto">
              <CustomButton
                text={p.button.text}
                shortText={p.button.shortText}
                href={p.button.href}
                hideUrl
                icon="ArrowRight"
                bgButton="bg-white"
                dark={false}
                hoverBg="bg-[#eef4fd]"
                className={p.main ? "!border-white" : ""}
              />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- SIRA vs non-SIRA table + source line + property type links ---------- */
export interface SiraTableData {
  head: HeadData;
  columns: [string, string]; // highlighted column first
  rows: { label: string; values: [string, string] }[];
  source: TextWithLinks;
  propertyLabel: string;
  properties: { text: string; href: string }[];
}

export function SiraTable({ data }: { data: SiraTableData }) {
  const cell = "border-t border-[#e8e8e8] px-6 py-[18px] text-left align-top text-[16px] leading-[1.5] 3xl:text-18";
  const last = data.rows.length - 1;
  return (
    <Section id="sira-amc">
      <AmcHead data={data.head} />
      <div className="mt-52 overflow-x-auto rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd]">
        <table className="w-full min-w-[680px] border-separate border-spacing-0">
          <thead>
            <tr>
              <th scope="col" className="px-6 pt-6 pb-[18px]">
                <span className="sr-only">Aspect</span>
              </th>
              <th scope="col" className="rounded-t-xl bg-primary px-6 pt-6 pb-[18px] text-left text-18 font-medium tracking-[-0.03em] text-white">
                {data.columns[0]}
              </th>
              <th scope="col" className="px-6 pt-6 pb-[18px] text-left text-18 font-medium tracking-[-0.03em] text-[#242e37]">
                {data.columns[1]}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r, i) => (
              <tr key={r.label}>
                <th scope="row" className={`${cell} w-[22%] font-medium text-[#242e37]`}>
                  {r.label}
                </th>
                <td className={`${cell} bg-[#eef4fd] text-[#242e37] ${i === last ? "rounded-b-xl" : ""}`}>{r.values[0]}</td>
                <td className={`${cell} text-paragraph`}>{r.values[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[15px] leading-[1.6] text-paragraph">
        <Linked value={data.source} />
      </p>
      <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-6 py-5 xl:flex-row xl:items-center xl:gap-6">
        <span className="shrink-0 text-18 font-medium text-primary">{data.propertyLabel}</span>
        <ul className="flex flex-wrap gap-2">
          {data.properties.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="inline-flex rounded-full border border-[#ebf2fd] bg-white px-3.5 py-1.5 text-[15px] text-primary transition-colors hover:bg-primary hover:text-white"
              >
                {p.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------- Visit timeline ---------- */
export interface VisitsData {
  head: HeadData;
  steps: { icon: string; title: string; text: string }[];
}

export function Visits({ data }: { data: VisitsData }) {
  const last = data.steps.length - 1;
  return (
    <Section id="maintenance-visit">
      <AmcHead data={data.head} />
      <ol className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {data.steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-3 rounded-2xl border border-[#efefef] bg-white p-6">
            <div className="flex items-center gap-3">
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-lg text-white ${
                  i === last ? "bg-[linear-gradient(135deg,#1a2e6e,#4578ff)]" : "bg-primary"
                }`}
              >
                <SvgIcon markup={s.icon} className="size-6" />
              </span>
              {i !== last && (
                <span aria-hidden="true" className="h-px flex-1 bg-[repeating-linear-gradient(90deg,#c7d9fb_0_6px,transparent_6px_12px)]" />
              )}
            </div>
            <small className="text-[14px] tracking-[0.02em] text-[#6d6d6d] uppercase">Step {i + 1}</small>
            <h3 className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">{s.title}</h3>
            <p className="text-[16px] leading-[1.55] text-paragraph 3xl:text-18">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- Common problems + repair-or-AMC choice ---------- */
export interface ProblemsData {
  head: HeadData;
  problems: { title: string; text: string }[];
  choice: {
    title: string;
    text: string;
    options: { main?: boolean; title: string; text: string; label: string; points: string[]; button: CtaButton }[];
  };
}

export function Problems({ data }: { data: ProblemsData }) {
  const { choice } = data;
  return (
    <Section id="cctv-repair">
      <AmcHead data={data.head} />
      <ul className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {data.problems.map((p) => (
          <li key={p.title} className="flex flex-col gap-2.5 rounded-2xl border border-[#f0f0f5] bg-[#fafafd] px-6 py-5">
            <b className="flex items-center gap-2.5 text-18 font-medium tracking-[-0.02em] text-paragraph">
              <span aria-hidden="true" className="size-2 shrink-0 bg-[#e00000]" />
              {p.title}
            </b>
            <span className="border-l-2 border-[#0a7a1e] pl-3 text-[16px] leading-[1.55] text-paragraph">{p.text}</span>
          </li>
        ))}
      </ul>
      <div className="mt-52 grid items-stretch gap-3 rounded-2xl border border-[#e9e9e9] bg-linear-to-r from-[#eef4fd] to-white p-6 lg:grid-cols-3 lg:gap-6 lg:p-8">
        <div>
          <h2 className="text-[24px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">{choice.title}</h2>
          <p className="mt-2.5 text-[16px] leading-[1.55] text-paragraph">{choice.text}</p>
        </div>
        {choice.options.map((o) => (
          <article
            key={o.title}
            className={`flex flex-col gap-3 rounded-2xl p-6 ${
              o.main ? "bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] text-white" : "border border-[#efefef] bg-white"
            }`}
          >
            <h4 className={`text-[20px] leading-[1.4] font-medium tracking-[-0.03em] ${o.main ? "text-white" : "text-primary"}`}>{o.title}</h4>
            <p className={`text-[16px] leading-[1.5] ${o.main ? "text-white" : "text-paragraph"}`}>{o.text}</p>
            <span className={`text-[13px] tracking-[0.02em] uppercase ${o.main ? "text-white/80" : "text-[#6d6d6d]"}`}>{o.label}</span>
            <MarkList items={o.points} onDark={o.main} />
            <div className="mt-auto pt-2">
              <CustomButton
                text={o.button.text}
                shortText={o.button.shortText}
                href={o.button.href}
                hideUrl
                icon="ArrowRight"
                bgButton="bg-white"
                dark={false}
                hoverBg="bg-[#eef4fd]"
                className={o.main ? "!border-white" : ""}
              />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Why GS IT: 3 cards ---------- */
export interface WhyData {
  head: HeadData;
  items: { icon: string; title: string; text: string }[];
}

export function Why({ data }: { data: WhyData }) {
  return (
    <Section id="why-gs-it">
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-3 md:grid-cols-3 md:gap-6">
        {data.items.map((it) => (
          <RoleCard key={it.title} icon={it.icon} title={it.title} text={it.text} />
        ))}
      </div>
    </Section>
  );
}

/* ---------- Related links box (under the FAQs) ---------- */
export function RelatedBox({ title, links }: { title: string; links: { text: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd] px-6 py-5 lg:flex-row lg:items-center lg:gap-6">
      <h3 className="text-18 font-medium text-primary">{title}</h3>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map((l) => (
          <li key={l.href + l.text}>
            <Link href={l.href} className="text-[16px] text-primary underline underline-offset-[3px] hover:no-underline">
              {l.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
