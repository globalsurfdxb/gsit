/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CustomButton from "@/app/components/common/CustomButton";
import { Linked } from "@/app/components/common/TextLinks";
import { AmcHead, Section } from "@/app/components/CctvAmc/Sections/parts";
import CoveragePlan from "./CoveragePlan";
import { CameraList, Challenges, Paths, ServiceGrid, SiraCards, Steps, Zones } from "./WarehouseSections";
import type {
  CamerasSection,
  CapsSection,
  ChecklistSection,
  EnvSection,
  FormatsSection,
  NeedsSection,
  PosCard,
  PositionsSection,
  ProcessSection,
  RelatedSection,
  Row,
  SiraSection,
  WhySection,
} from "./types";

// Sections of the CCTV environment pages, styled as in the handoff (gs-caps, rt-fmt, gs-ps, rt-pos, rt-sp, gs-steps, gs-roles, gs-services)

const Icon = ({ markup, className = "size-5" }: { markup: string; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
    dangerouslySetInnerHTML={{ __html: markup }}
  />
);

const Chip = ({ icon, large = false, white = false }: { icon: string; large?: boolean; white?: boolean }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-lg text-primary ${white ? "bg-white" : large ? "bg-[#eef4fd]" : "bg-[#eef5ff]"} ${
      large ? "size-[52px]" : "size-[42px]"
    }`}
  >
    <Icon markup={icon} className={large ? "size-6" : "size-5"} />
  </span>
);

const tickPath = <path d="m8 12 3 3 5-6" />;
const crossPath = <path d="M9 9l6 6M15 9l-6 6" />;

export function MarkIcon({ kind, className }: { kind: "tick" | "cross"; className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`size-6 shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="9" />
      {kind === "tick" ? tickPath : crossPath}
    </svg>
  );
}

const cardBg = (dark?: boolean) =>
  dark ? "bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)]" : "bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]";

const BentoTitle = ({ title, dark }: { title: [string, string]; dark?: boolean }) => (
  <h3 className={`text-[20px] leading-[1.75] font-medium tracking-[-0.03em] lg:text-[24px] lg:leading-[1.5] ${dark ? "text-white" : "text-paragraph"}`}>
    <span className="block">{title[0]}</span>
    <span className={`block ${dark ? "text-white/70" : "text-paragraph/50"}`}>{title[1]}</span>
  </h3>
);

// shortText (optional): CustomButton swaps to it only when text would wrap
// hideUrl (optional): a same-page target renders as a button, so no address shows on hover
const Btn = ({ text, shortText, href, hideUrl, outline = false, onDark = false }: { text: string; shortText?: string; href: string; hideUrl?: boolean; outline?: boolean; onDark?: boolean }) =>
  outline ? (
    <CustomButton text={text} shortText={shortText} href={href} hideUrl={hideUrl} icon="ArrowRight" bgButton="bg-white" dark={false} hoverBg="bg-[#fafafa]" className={onDark ? "!border-white" : ""} />
  ) : (
    <CustomButton text={text} shortText={shortText} href={href} hideUrl={hideUrl} icon="ArrowRight" bgButton="bg-primary" dark />
  );

const RowView = ({ row }: { row: Row }) => (
  <div className="mt-52 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
    {row.button && <Btn text={row.button.text} href={row.button.href} hideUrl={row.button.hideUrl} />}
    <p className="text-[16px] leading-[1.5] text-paragraph 3xl:text-[18px]">
      <Linked value={row.text} />
    </p>
  </div>
);

/* ---------- Services: icon, title, text and a "You get" outcome line ---------- */
function Caps({ data }: { data: CapsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ul className="mt-52 grid gap-y-6 md:grid-cols-2 md:gap-x-6 md:gap-y-[42px] lg:grid-cols-3">
        {data.items.map((it) => (
          <li key={it.title} className="flex flex-col lg:px-3 xl:px-6">
            <Chip icon={it.icon} large />
            <h3 className="mt-4 text-[20px] leading-[1.75] text-primary lg:text-[24px] lg:leading-[1.5]">{it.title}</h3>
            <p className="my-4 text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">
              <Linked value={it.text} />
            </p>
            {it.outcome && (
              <p className="mt-auto border-l-2 border-primary pl-3 text-[16px] leading-[1.625] text-primary 3xl:text-[18px]">
                <Linked value={it.outcome} />
              </p>
            )}
          </li>
        ))}
      </ul>
      {data.row && <RowView row={data.row} />}
    </Section>
  );
}

/* ---------- Institution / site formats: tinted cards (subgrid rows line up) ---------- */
function Formats({ data }: { data: FormatsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ul className="mt-52 grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {data.items.map((it) => (
          <li
            key={it.title}
            className="row-span-4 grid grid-rows-subgrid gap-y-3 rounded-2xl border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,0.2)] motion-reduce:transition-none"
          >
            <span className="justify-self-start">
              <Chip icon={it.icon} white />
            </span>
            <h3 className="mt-1 text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph lg:text-[24px] lg:leading-[1.5]">{it.title}</h3>
            <p className="flex items-start gap-2.5 text-[16px] leading-[1.5] text-paragraph 3xl:text-[18px]">
              <svg viewBox="0 0 24 24" fill="none" stroke="#e00000" strokeWidth={2} strokeLinecap="round" aria-hidden="true" className="mt-1 size-4 shrink-0 3xl:mt-[5px]">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7.5v5.5M12 16.5v.01" />
              </svg>
              <span>
                <span className="sr-only">{data.needLabel} </span>
                {it.need}
              </span>
            </p>
            <p className="border-t border-[#d3d3d3] pt-4 text-[16px] leading-[1.5] text-paragraph 3xl:text-[18px]">
              <b className="mb-1 block text-[13px] font-medium tracking-[0.04em] text-primary uppercase">{data.doLabel}</b>
              <Linked value={it.do} />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- The need / What we do rows ---------- */
function Needs({ data }: { data: NeedsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid overflow-hidden rounded-2xl bg-[#fafafd]">
        {data.rows.map((r, i) => (
          <div key={r.title} className={`grid gap-4 md:grid-cols-2 lg:gap-6 ${i ? "border-t border-white" : ""}`}>
            <div className="bg-[#fafafd] p-4 md:p-6">
              {r.icon && (
                <span className="mb-3 flex">
                  <Chip icon={r.icon} />
                </span>
              )}
              <span className="block text-[16px] leading-[1.4] text-[#e00000]">{data.needLabel}</span>
              <h3 className="mt-4 text-[20px] leading-[1.75] font-medium tracking-[-0.03em] text-paragraph lg:text-[24px] lg:leading-[1.5]">{r.title}</h3>
              <p className="mt-2 max-w-[62ch] text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">
                <Linked value={r.text} />
              </p>
            </div>
            <div className={`bg-[#fcfdf8] p-5 md:px-6 md:pb-6 ${data.offset ? "md:pt-[78px]" : "md:pt-7"}`}>
              <span className="block text-[16px] leading-[1.4] text-[#0a7a1e]">{data.doLabel}</span>
              <p className={`mt-3.5 max-w-[66ch] text-[16px] leading-[1.45] text-paragraph xl:text-[18px] ${data.offset ? "md:mt-4" : "md:mt-[22px]"}`}>
                <Linked value={r.solution} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Covered / never covered cards ---------- */
function PosCardView({ card }: { card: PosCard }) {
  return (
    <article className={`flex min-h-[180px] flex-col gap-5 rounded-2xl p-4 md:min-h-[220px] md:p-6 2xl:min-h-[232px] ${cardBg(card.dark)}`}>
      <span
        className={`inline-flex self-start rounded-full px-3 py-1 text-[14px] leading-[1.4] ${card.dark ? "bg-white/15 text-white" : "bg-white text-primary"}`}
      >
        {card.label}
      </span>
      <BentoTitle title={card.title} dark={card.dark} />
      <ul className="grid gap-3">
        {card.items.map((it) => (
          <li
            key={it}
            className={`flex gap-3 leading-[1.5] ${card.kind === "cross" ? "text-[18px]" : "text-[16px] 3xl:text-[18px]"} ${card.dark ? "text-white" : "text-paragraph"}`}
          >
            <MarkIcon kind={card.kind} className={card.dark ? "stroke-white" : "stroke-primary"} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Positions({ data }: { data: PositionsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-6 md:grid-cols-2">
        {data.cards.map((c) => (
          <PosCardView key={c.label} card={c} />
        ))}
      </div>
      {data.row && <RowView row={data.row} />}
    </Section>
  );
}

/* ---------- SIRA requirements + maintenance cards ---------- */
function Sira({ data }: { data: SiraSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {data.cards.map((c) => (
          <article key={c.title.join(" ")} className={`flex flex-col gap-5 rounded-2xl p-4 md:p-6 ${cardBg(c.dark)}`}>
            <img
              src={c.icon.src}
              alt={c.icon.alt}
              width={c.icon.width}
              height={c.icon.height}
              loading="lazy"
              className={`h-[84px] w-auto self-start ${c.dark ? "opacity-90 brightness-0 invert" : ""}`}
            />
            <BentoTitle title={c.title} dark={c.dark} />
            {c.chips && (
              <ul className="flex flex-wrap gap-2">
                {c.chips.map((ch) => (
                  <li key={ch} className="rounded-full bg-white px-3.5 py-1.5 text-[15px] leading-[1.4] text-primary">
                    {ch}
                  </li>
                ))}
              </ul>
            )}
            <p className={`mt-4 text-[16px] leading-[1.4] lg:mt-6 lg:leading-[1.445] 3xl:text-[18px] ${c.dark ? "text-white" : "text-paragraph"}`}>
              <Linked value={c.text} className={c.dark ? "text-white underline underline-offset-[3px]" : undefined} />
            </p>
            <div className="mt-auto">
              <Btn text={c.button.text} shortText={c.button.shortText} href={c.button.href} outline={c.dark} onDark={c.dark} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

// Consultation panel title: h3 by default, h2 when the page opts in (panel.titleTag); same look either way
const PanelTitle = ({ tag: Tag = "h3", children }: { tag?: "h2" | "h3"; children: React.ReactNode }) => (
  <Tag className="text-[24px] leading-[1.5] font-medium tracking-[-0.03em] text-primary">{children}</Tag>
);

/* ---------- Installation process: numbered steps, photo + consultation panel ---------- */
function Process({ data }: { data: ProcessSection }) {
  const five = data.columns === 5;
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ol className={`mt-52 grid gap-[30px] md:grid-cols-3 ${five ? "xl:grid-cols-5 xl:gap-6" : "lg:gap-x-6 lg:gap-y-8"}`}>
        {data.steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-5">
            <div>
              <p aria-hidden="true" className="text-[62px] leading-none font-bold text-[#dae7f0]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-[24px] leading-[1.5] font-medium tracking-[-0.03em] text-primary">{s.title}</h3>
            </div>
            <p className="text-[18px] leading-[1.445] text-paragraph">
              <Linked value={s.text} />
            </p>
          </li>
        ))}
      </ol>
      {(data.image || data.panel) && (
        <div className="mt-52 grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {data.image && (
            <figure className="m-0 flex flex-col overflow-hidden rounded-2xl bg-[#eef4fd]">
              <img
                src={data.image.src}
                alt={data.image.alt}
                loading="lazy"
                style={{ objectPosition: data.image.position }}
                className="block aspect-[751/419] min-h-60 w-full flex-1 object-cover"
              />
              {data.image.caption && <figcaption className="px-5 py-3.5 text-[16px] text-primary">{data.image.caption}</figcaption>}
            </figure>
          )}
          {data.panel && (
            <div className="flex flex-col gap-8 rounded-2xl border border-[#e9e9e9] bg-linear-to-r from-[#f4f4f433] to-[#f0f0f033] p-6">
              <div className="flex max-w-[557px] flex-col gap-8">
                <div>
                  <PanelTitle tag={data.panel.titleTag}>{data.panel.title}</PanelTitle>
                  <p className="mt-4 text-[18px] leading-[1.445] text-paragraph">{data.panel.text}</p>
                </div>
                <div className="flex flex-wrap gap-4">
                  {data.panel.buttons.map((b, i) => (
                    <Btn key={b.href} text={b.text} href={b.href} hideUrl={b.hideUrl} outline={i > 0} />
                  ))}
                </div>
              </div>
              <ul className="grid gap-x-8 gap-y-6 md:grid-cols-2">
                {data.panel.checklist.map((c) => (
                  <li key={c} className="flex gap-4 text-[16px] leading-[1.445] text-paragraph 3xl:text-[18px]">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-8 shrink-0 text-primary">
                      <circle cx="16" cy="16" r="12" />
                      <path d="m11 16 3.5 3.5L21 13" />
                    </svg>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}

/* ---------- Why GS IT: illustrated icons ---------- */
function Why({ data }: { data: WhySection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ul className={`mt-52 grid md:grid-cols-2 xl:grid-cols-4 ${data.tinted ? "gap-3 md:gap-6" : "gap-6"}`}>
        {data.items.map((it) => (
          <li key={it.title} className={`flex flex-col rounded-2xl md:p-6 ${data.tinted ? "gap-6 p-5 bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]" : "gap-6 p-1 lg:gap-[55px]"}`}>
            <span className="flex h-8 md:h-[58px] items-center">
              <img src={it.icon.src} alt="" width={it.icon.width} height={it.icon.height} loading="lazy" className={`${data.tinted ? "h-8 md:h-[52px]" : "h-8 md:h-[58px]"} w-auto`} />
            </span>
            <div>
              <h3
                className={`font-medium tracking-[-0.03em] text-primary ${data.tinted ? "text-[20px] leading-[1.5] lg:text-[24px]" : "text-[24px] leading-[1.5]"}`}
              >
                {it.title}
              </h3>
              <p
                className={
                  data.tinted
                    ? "mt-3 text-[16px] leading-[1.625] text-paragraph min-[1680px]:text-[18px] min-[1680px]:leading-[1.445]"
                    : "mt-4 text-[18px] leading-[1.445] text-paragraph"
                }
              >
                <Linked value={it.text} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- Related services: photo cards with an arrow chip ---------- */
function Related({ data }: { data: RelatedSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ul className={`mt-52 grid md:grid-cols-2 xl:grid-cols-4 ${data.wide ? "gap-6" : "gap-x-6 gap-y-10 lg:grid-cols-3"}`}>
        {data.items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="group flex h-full flex-col">
              <span
                className={`block w-full overflow-hidden rounded-2xl bg-[#f2f2f9] ${data.wide ? "mb-5 aspect-[365/220]" : "mb-6 aspect-[4/3] max-h-[270px]"}`}
              >
                <img
                  src={it.image}
                  alt={it.alt}
                  loading="lazy"
                  style={{ objectPosition: it.position }}
                  className={`block h-full w-full object-cover ${data.wide ? "transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" : ""}`}
                />
              </span>
              <span className={`mb-2 flex items-start justify-between gap-3 ${data.wide ? "" : "md:mb-4"}`}>
                <span
                  className={`font-medium tracking-[-0.03em] text-paragraph transition-colors duration-300 group-hover:text-primary ${
                    data.wide ? "text-[20px] leading-[1.5] xl:text-[24px]" : "text-[20px] leading-[1.75] lg:text-[24px] lg:leading-[1.5]"
                  }`}
                >
                  {it.title}
                </span>
                <span
                  aria-hidden="true"
                  className="flex size-[42px] shrink-0 items-center justify-center rounded-lg border border-[#ebf2fd] bg-[#f5f9fc] text-primary transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#1a2e6e_0%,#1a3fa0_100%)] group-hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-5">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </span>
              <span className="text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">{it.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- Numbered checklist cards ---------- */
function Checklist({ data }: { data: ChecklistSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ol className="mt-52 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((it, i) => (
          <li
            key={it.title ?? it.text}
            className="flex items-start gap-3.5 rounded-2xl border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] px-5 py-[18px] text-[16px] leading-[1.5] text-paragraph"
          >
            <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#eef5ff] text-[14px] font-semibold text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              {it.title && <b className="mb-0.5 block font-medium text-[#2e2e2e]">{it.title}</b>}
              {it.text}
            </span>
          </li>
        ))}
      </ol>
      {data.row && <RowView row={data.row} />}
    </Section>
  );
}

/* ---------- Camera types ---------- */
function Cameras({ data }: { data: CamerasSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {data.items.map((it) => (
          <article
            key={it.title}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,0.2)] motion-reduce:transition-none"
          >
            <span className="flex h-[180px] items-center justify-center bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]">
              <img src={it.image} alt={it.alt} width={140} height={140} loading="lazy" className="size-[140px] object-contain mix-blend-multiply" />
            </span>
            <div className="flex flex-1 flex-col gap-2 px-6 pt-5 pb-6">
              <h3 className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary lg:text-[24px] lg:leading-[1.5]">{it.title}</h3>
              <p className="text-[16px] leading-[1.55] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]">{it.text}</p>
              <small className="mt-auto border-t border-[#efefef] pt-3 text-[14px] text-paragraph">
                <b className="font-medium text-primary">{data.bestLabel} </b>
                {it.best}
              </small>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function EnvSectionView({ section }: { section: EnvSection }) {
  switch (section.type) {
    case "service-grid":
      return <ServiceGrid data={section} />;
    case "zones":
      return <Zones data={section} />;
    case "challenges":
      return <Challenges data={section} />;
    case "paths":
      return <Paths data={section} />;
    case "sira-cards":
      return <SiraCards data={section} />;
    case "camera-list":
      return <CameraList data={section} />;
    case "steps":
      return <Steps data={section} />;
    case "caps":
      return <Caps data={section} />;
    case "coverage":
      return (
        <Section id={section.id}>
          <AmcHead data={section.head} />
          <CoveragePlan data={section} />
        </Section>
      );
    case "formats":
      return <Formats data={section} />;
    case "needs":
      return <Needs data={section} />;
    case "positions":
      return <Positions data={section} />;
    case "sira":
      return <Sira data={section} />;
    case "process":
      return <Process data={section} />;
    case "why":
      return <Why data={section} />;
    case "related":
      return <Related data={section} />;
    case "checklist":
      return <Checklist data={section} />;
    case "cameras":
      return <Cameras data={section} />;
  }
}
