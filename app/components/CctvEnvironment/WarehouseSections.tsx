/* eslint-disable @next/next/no-img-element */
import CustomButton from "@/app/components/common/CustomButton";
import { Linked } from "@/app/components/common/TextLinks";
import { AmcHead, Section } from "@/app/components/CctvAmc/Sections/parts";
import type {
  CameraListSection,
  ChallengesSection,
  Note,
  PathsSection,
  Row,
  ServiceGridSection,
  SiraCardsSection,
  StepsSection,
  ZonesSection,
} from "./types";

// Sections of the warehouse page, styled as in the handoff's "hero--bleed" template
// (caps, cov, bc, ne, sp, cams, proc). Body text steps up to 18px from 1680px, as there.

const lg18 = "min-[1680px]:text-[18px] min-[1680px]:leading-[1.445]";
const tint = "bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]";
const dark = "bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] text-white";

const Icon = ({ markup, className }: { markup: string; className: string }) => (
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

// 42px white chip (notes, challenge cards)
const SmallChip = ({ icon }: { icon: string }) => (
  <span className="flex size-[42px] shrink-0 items-center justify-center rounded-lg bg-white text-primary">
    <Icon markup={icon} className="size-5" />
  </span>
);

const Tick = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`size-6 shrink-0 ${className}`}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12 3 3 5-6" />
  </svg>
);

export const WhBtn = ({ text, href, outline = false, onDark = false }: { text: string; href: string; outline?: boolean; onDark?: boolean }) =>
  outline ? (
    <CustomButton text={text} href={href} icon="ArrowRight" bgButton="bg-white" dark={false} hoverBg="bg-[#fafafa]" className={onDark ? "!border-white" : ""} />
  ) : (
    <CustomButton text={text} href={href} icon="ArrowRight" bgButton="bg-primary" dark />
  );

const NoteView = ({ note }: { note: Note }) => (
  <p className={`mt-52 flex items-start gap-4 rounded-2xl bg-[linear-gradient(90deg,#eef4fd_0%,#eaf1fc_100%)] px-6 py-5 text-[16px] leading-[1.625] text-paragraph ${lg18}`}>
    <SmallChip icon={note.icon} />
    <span>
      <Linked value={note.text} />
    </span>
  </p>
);

const RowView = ({ row }: { row: Row }) => (
  <div className="mt-52 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
    {row.button && <WhBtn text={row.button.text} href={row.button.href} />}
    <p className="text-[16px] leading-[1.5] text-paragraph min-[1680px]:text-[18px]">
      <Linked value={row.text} />
    </p>
  </div>
);

/* ---------- Services: 3 columns with dividers, "You get" outcome, optional note ---------- */
export function ServiceGrid({ data }: { data: ServiceGridSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <ul className="mt-52 grid gap-x-4 gap-y-6 md:grid-cols-2 md:gap-x-6 md:gap-y-[42px] lg:grid-cols-3 lg:gap-y-0">
        {data.items.map((it) => (
          <li
            key={it.title}
            className="flex flex-col border-[#efefef] py-2 lg:border-t lg:border-l lg:px-6 lg:py-8 lg:[&:nth-child(-n+3)]:border-t-0 lg:[&:nth-child(-n+3)]:pt-2 lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0"
          >
            <span className="flex size-[52px] shrink-0 items-center justify-center rounded-lg bg-[#eef4fd] text-primary sm:size-[58px]">
              <Icon markup={it.icon} className="size-6" />
            </span>
            <h3 className="mt-4 text-[20px] leading-[1.5] text-primary lg:text-[24px]">{it.title}</h3>
            <p className={`mt-3 mb-4 text-[16px] leading-[1.625] text-paragraph ${lg18}`}>
              <Linked value={it.text} />
            </p>
            {it.outcome && (
              <p className={`mt-auto border-l-2 border-primary pl-3 text-[16px] leading-[1.625] text-primary ${lg18}`}>
                <Linked value={it.outcome} />
              </p>
            )}
          </li>
        ))}
      </ul>
      {data.note && <NoteView note={data.note} />}
    </Section>
  );
}

/* ---------- Camera plan + numbered zones with a Read / Identify / Observe / Detect tag ---------- */
export function Zones({ data }: { data: ZonesSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
        <figure className="m-0 rounded-2xl bg-[#eef4fd] p-3 lg:p-[18px]">
          <div className="rounded-xl border border-[#efefef] bg-white p-5 lg:p-6">
            <figcaption className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
              <b className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{data.plan.title}</b>
              <span className="rounded-full bg-[#eef5ff] px-3 py-1 text-[13px] tracking-[0.04em] text-primary uppercase">{data.plan.badge}</span>
            </figcaption>
            <div className="rounded-[10px] bg-[#f8f9fd] p-2.5 [&_svg]:block [&_svg]:h-auto [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: data.plan.svg }} />
          </div>
        </figure>
        <div>
          <ol className="m-0 list-none p-0">
            {data.zones.map((z, i) => (
              <li key={z.n} className={`grid grid-cols-[42px_1fr] gap-4 ${i ? "border-t border-[#efefef] py-4" : "pb-4"}`}>
                <span aria-hidden="true" className="flex size-[42px] items-center justify-center rounded-lg bg-primary text-[16px] font-medium text-white">
                  {z.n}
                </span>
                <div>
                  <b className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{z.title}</b>{" "}
                  <span
                    className={`ml-2 inline-flex rounded-full border px-2.5 py-0.5 align-[3px] text-[13px] leading-[1.5] ${
                      z.strong ? "border-primary bg-primary text-white" : "border-[#c7d9fb] bg-white text-primary"
                    }`}
                  >
                    {z.tag}
                  </span>
                  <p className={`mt-1 text-[16px] leading-[1.55] text-paragraph ${lg18}`}>{z.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`mt-2 border-l-2 border-primary pl-3 text-[16px] leading-[1.625] text-primary ${lg18}`}>{data.note}</p>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Building challenges: problem on top, "What we do" below ---------- */
export function Challenges({ data }: { data: ChallengesSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6">
        {data.items.map((it) => (
          <article key={it.title} className="flex flex-col overflow-hidden rounded-2xl border border-[#efefef]">
            <div className="bg-[#fafafd] px-6 py-5">
              <SmallChip icon={it.icon} />
              <h3 className="mt-4 text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph lg:text-[24px] lg:leading-[1.5]">{it.title}</h3>
              <p className={`mt-2 text-[16px] leading-[1.625] text-paragraph ${lg18}`}>{it.text}</p>
            </div>
            <div className="flex-1 border-t border-[#efefef] bg-[#fcfdf8] px-6 py-5">
              <span className="block text-[14px] leading-[1.4] tracking-[0.02em] text-[#0a7a1e] uppercase">{data.doLabel}</span>
              <p className={`mt-2 text-[16px] leading-[1.55] text-paragraph ${lg18}`}>{it.fix}</p>
            </div>
          </article>
        ))}
      </div>
      {data.note && <NoteView note={data.note} />}
    </Section>
  );
}

/* ---------- New or existing: labelled tick lists ---------- */
export function Paths({ data }: { data: PathsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6">
        {data.cards.map((c) => (
          <article key={c.label} className={`rounded-2xl p-6 md:p-8 ${c.dark ? dark : tint}`}>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-[14px] tracking-[0.02em] uppercase ${c.dark ? "bg-white/16 text-white" : "bg-white text-primary"}`}
            >
              {c.label}
            </span>
            <h3 className={`mt-4 text-[24px] leading-[1.5] font-medium tracking-[-0.03em] ${c.dark ? "text-white" : "text-primary"}`}>{c.title}</h3>
            <ul className="mt-4 grid gap-3">
              {c.items.map((it) => (
                <li key={it} className={`flex gap-3 text-[16px] leading-[1.5] min-[1680px]:text-[18px] ${c.dark ? "text-white" : "text-paragraph"}`}>
                  <Tick className={c.dark ? "text-white" : "text-primary"} />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {data.row && <RowView row={data.row} />}
    </Section>
  );
}

/* ---------- SIRA + maintenance ---------- */
export function SiraCards({ data }: { data: SiraCardsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-3 lg:grid-cols-[1.25fr_1fr] lg:gap-6">
        {data.cards.map((c) => (
          <article key={c.title} className={`flex flex-col gap-5 rounded-2xl p-6 lg:p-8 ${c.dark ? dark : "border border-[#e9e9e9] bg-white"}`}>
            <img
              src={c.icon.src}
              alt={c.icon.alt}
              width={c.icon.width}
              height={c.icon.height}
              loading="lazy"
              className={`h-[72px] w-auto self-start ${c.dark ? "opacity-90 brightness-0 invert" : ""}`}
            />
            <h3 className={`text-[24px] leading-[1.4] font-medium tracking-[-0.03em] ${c.dark ? "text-white" : "text-paragraph"}`}>
              {c.title}
              {c.highlight && <span className={c.dark ? "" : "text-primary"}> {c.highlight}</span>}
            </h3>
            {c.chips && (
              <ul className="flex flex-wrap gap-2">
                {c.chips.map((ch) => (
                  <li key={ch} className="rounded-full bg-[#eef5ff] px-3.5 py-1.5 text-[15px] leading-[1.4] text-primary">
                    {ch}
                  </li>
                ))}
              </ul>
            )}
            <p className={`text-[16px] leading-[1.625] ${lg18} ${c.dark ? "text-white" : "text-paragraph"}`}>
              <Linked value={c.text} className={c.dark ? "text-white underline underline-offset-[3px]" : undefined} />
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4">
              <WhBtn text={c.button.text} href={c.button.href} outline={c.dark} onDark={c.dark} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Camera types: image box beside the text, "Used for" pill ---------- */
export function CameraList({ data }: { data: CameraListSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {data.items.map((it) => (
          <div
            key={it.title}
            className="flex flex-col min-[430px]:flex-row items-center gap-4 rounded-2xl border border-[#efefef] bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,0.2)] motion-reduce:transition-none xl:p-5"
          >
            <span className="flex size-[104px] shrink-0 self-start min-[430px]:self-center items-center justify-center rounded-xl border border-[#efefef] bg-white">
              <img
                src={it.image}
                alt={it.alt}
                width={96}
                height={96}
                loading="lazy"
                className="size-[88px] object-contain"
              />
            </span>
            <div>
              <h3 className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">
                {it.title}
              </h3>
              <p
                className={`mt-1.5 text-[16px] leading-[1.5] text-paragraph ${lg18}`}
              >
                {it.text}
              </p>
              <small className="mt-2.5 inline-flex rounded-full bg-[#eef5ff] px-2.5 py-[3px] text-[13px] leading-[1.5] text-primary">
                <span className="sr-only">{data.useLabel} </span>
                {it.use}
              </small>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- How it works: photo, vertical steps, then a call-to-action panel ---------- */
export function Steps({ data }: { data: StepsSection }) {
  return (
    <Section id={data.id}>
      <AmcHead data={data.head} />
      <div className="mt-52 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 xl:items-stretch">
        <figure className="m-0 flex w-full flex-col overflow-hidden rounded-2xl bg-[#f2f2f9]">
          <img
            src={data.image.src}
            alt={data.image.alt}
            width={1024}
            height={768}
            loading="lazy"
            className="block aspect-[4/3] h-auto w-full flex-none xl:aspect-auto xl:min-h-0 xl:flex-[1_1_0] xl:object-cover xl:object-[45%_30%]"
          />
          <figcaption className="flex-none bg-[#eef4fd] px-[18px] py-3.5 text-[15px] leading-[1.5] text-primary">{data.image.caption}</figcaption>
        </figure>
        <ol className="m-0 list-none p-0">
          {data.steps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[42px_1fr] gap-4 pb-6">
              <span aria-hidden="true" className="flex size-[42px] items-center justify-center rounded-lg bg-[#eef5ff] text-[16px] font-medium text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              {i < data.steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-[50px] bottom-1.5 left-5 w-px bg-[repeating-linear-gradient(180deg,#c7d9fb_0_6px,transparent_6px_12px)]" />
              )}
              <div>
                <h3 className="pt-[7px] text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary lg:text-[22px]">{s.title}</h3>
                <p className={`mt-1.5 text-[16px] leading-[1.55] text-paragraph ${lg18}`}>
                  <Linked value={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-52 flex flex-col gap-5 rounded-2xl border border-[#e9e9e9] bg-[linear-gradient(90deg,#eef4fd,#fff)] p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
        <div>
          <h3 className="text-[24px] leading-[1.5] font-medium tracking-[-0.03em] text-primary">{data.cta.title}</h3>
          <p className={`mt-1.5 text-[16px] leading-[1.55] text-paragraph ${lg18}`}>{data.cta.text}</p>
        </div>
        <div className="flex flex-wrap gap-4 lg:shrink-0 lg:flex-nowrap">
          {data.cta.buttons.map((b, i) => (
            <WhBtn key={b.href} text={b.text} href={b.href} outline={i > 0} />
          ))}
        </div>
      </div>
    </Section>
  );
}
