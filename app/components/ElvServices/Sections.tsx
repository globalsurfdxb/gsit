/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CustomButton from "@/app/components/common/CustomButton";
import HashButton from "@/app/components/common/HashButton";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import LucideIcon from "@/app/components/common/LucideIcon";
import { CheckCircle, DARK, Shell, Squares, TINT } from "@/app/components/common/Sections/Solution/ui";
import type { IconItem, Section } from "./types";

// Section bodies for the ELV & Surveillance pages, built to the handoff's styles

const ARROW = "/assets/images/icons/fullarrow.svg";
const TITLE = "text-[18px] font-medium leading-[26px] tracking-[-0.03em] text-primary lg:text-24 lg:leading-[36px]";
const BODY = "text-[16px] leading-[26px] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]";
const TINT_CARD = `${TINT} rounded-2xl border border-[#efefef]`;

type Of<T extends Section["type"]> = Extract<Section, { type: T }>;

// Icon in a rounded square: tinted by default, white on tinted cards, translucent on navy cards
function Chip({ icon, tone = "tint", size = "sm" }: { icon: string; tone?: "tint" | "white" | "dark"; size?: "sm" | "md" }) {
  const bg = tone === "dark" ? "bg-white/14 text-white" : tone === "white" ? "bg-white text-primary" : "bg-[#eef5ff] text-primary";
  return (
    <span className={`grid shrink-0 place-items-center ${size === "md" ? "size-[52px] rounded-xl" : "size-[42px] rounded-lg"} ${bg}`}>
      <LucideIcon name={icon} className={size === "md" ? "size-7" : "size-6"} strokeWidth={1.5} />
    </span>
  );
}

const PrimaryButton = ({ text, href, hideUrl }: { text: string; href: string; hideUrl?: boolean }) => (
  <CustomButton text={text} href={href} icon={ARROW} bgButton="bg-primary" dark hideUrl={hideUrl} />
);

export function Overview({ s }: { s: Of<"overview"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <div className="mt-52 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col justify-center gap-6">
          {s.paragraphs.map((p) => (
            <p key={p} className="text-18 leading-[1.5] text-[#2e2e2e] lg:text-20">
              {p}
            </p>
          ))}
          {s.points && (
            <ul className="grid list-none gap-3 p-0">
              {s.points.map((pt) => (
                <li key={pt.title} className={`flex gap-4 p-5 ${TINT_CARD}`}>
                  <span className="mt-0.5 text-primary">
                    <LucideIcon name={pt.icon} className="size-6" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="text-18 font-medium leading-[1.4] text-primary lg:text-20">{pt.title}</h3>
                    <p className={`mt-1 ${BODY}`}>{pt.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <figure className="relative min-h-[280px] lg:min-h-[340px] overflow-hidden rounded-2xl border border-[#efefef] shadow-[0_18px_40px_rgba(17,74,159,.10)]  ">
          <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </figure>
      </div>
    </Shell>
  );
}

export function Risks({ s }: { s: Of<"risks"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ol className="mt-52 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {s.items.map((r, i) => (
          <li
            key={r.title}
            className="flex flex-col gap-3 rounded-2xl bg-[#fdf1f0] p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-16px_rgba(214,50,38,.25)]"
          >
            <span className="text-[40px] font-light leading-none tracking-[0.03em] text-[#d63226] lg:text-[46px]">{String(i + 1).padStart(2, "0")}</span>
            <h3 className={`${TITLE} !text-paragraph`}>{r.title}</h3>
            <p className={BODY}>{r.text}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function SolutionCard({ it, as: Tag = "h3" }: { it: IconItem & { link?: { text: string; href: string } }; as?: "h3" | "h4" }) {
  const title = <Tag className={`${TITLE} mt-5`}>{it.title}</Tag>;
  return (
    <li className="flex flex-col rounded-2xl border border-[#d3d3d3] bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.25)]">
      <Chip icon={it.icon} size="md" />
      {it.link ? (
        <Link href={it.link.href} className="hover:underline">
          {title}
        </Link>
      ) : (
        title
      )}
      <p className={`mt-2 ${BODY}`}>{it.text}</p>
    </li>
  );
}

export function Solutions({ s }: { s: Of<"solutions"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <div className="mt-52 grid gap-10 lg:gap-13">
        {s.groups.map((g, gi) => {
          const heading = g.title && (
            <h3 className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[18px] font-medium leading-[1.4] text-[#2e2e2e] md:text-20 lg:text-24">
              {g.icon && (
                <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#eef5ff] text-primary">
                  <LucideIcon name={g.icon} className="size-6" strokeWidth={1.5} />
                </span>
              )}
              {g.title}
              {g.count && <small className="whitespace-nowrap rounded-full bg-[#eef5ff] px-3 py-[3px] text-[14px] font-normal text-primary">{g.count}</small>}
            </h3>
          );
          const cols = g.image ? "md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3";
          const cards = (
            <ul className={`grid list-none gap-4 p-0 lg:gap-6 ${cols}`}>
              {g.items.map((it) => (
                <SolutionCard key={it.title} it={it} as={s.itemHeading} />
              ))}
            </ul>
          );
          return g.image ? (
            <div key={gi} className="grid gap-6 lg:grid-cols-[minmax(0,.32fr)_minmax(0,1fr)]">
              <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[240px]">
                <Image src={g.image.src} alt={g.image.alt} fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" />
              </figure>
              <div>
                {heading}
                {cards}
              </div>
            </div>
          ) : (
            <div key={gi}>
              {heading}
              {cards}
            </div>
          );
        })}
      </div>
    </Shell>
  );
}

const NUM_BG = ["bg-[#4578ff]", "bg-[#2f63e0]", "bg-[#1a3fa0]", "bg-primary", "bg-[#1a2e6e]"];

export function Coverage({ s }: { s: Of<"coverage"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ol className="mt-52 grid list-none gap-x-6 gap-y-10 p-0 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-5 xl:gap-y-6 3xl:gap-x-7">
        {s.items.map((c, i) => (
          <li key={c.title} className="flex flex-col">
            <div className="relative mb-6 aspect-[4/3] max-h-[270px] overflow-hidden rounded-2xl bg-[#f2f2f9] xl:mb-5">
              <img src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" className="size-full object-cover" />
              <span
                className={`absolute left-3 top-3 z-[2] grid size-12 place-items-center rounded-lg text-[18px] font-semibold text-white shadow-[0_8px_16px_-6px_rgba(17,74,159,.45)] lg:left-4 lg:top-4 lg:size-[52px] lg:text-20 ${NUM_BG[i % NUM_BG.length]}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mb-2 text-[13px] uppercase tracking-[0.06em] text-primary">{c.label}</p>
            <h3 className="mb-2 text-[18px] font-medium leading-[1.5] tracking-[-0.03em] text-paragraph md:mb-3 md:text-20 md:leading-[1.75] lg:text-24 lg:leading-[1.5] xl:mb-3 xl:text-20 xl:leading-[1.4] 3xl:text-[22px]">
              {c.title}
            </h3>
            <p className="text-[16px] leading-[1.625] text-paragraph xl:text-[15px] xl:leading-[1.6] 3xl:text-[16px] 3xl:leading-[1.625]">{c.text}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export function Features({ s }: { s: Of<"features"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ul className="mt-52 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {s.items.map((f) => (
          <li
            key={f.title}
            className={`flex flex-col gap-4 p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.2)] ${TINT_CARD}`}
          >
            <Chip icon={f.icon} tone="white" />
            <div>
              <h3 className={TITLE}>{f.title}</h3>
              <p className={`mt-2 ${BODY}`}>{f.text}</p>
            </div>
          </li>
        ))}
        {s.cta && (() => {
          const cls = `flex flex-1 flex-col justify-between gap-4 rounded-2xl p-6 ${DARK}`;
          const body = (
            <>
              <div className="flex flex-col gap-4">
                <Chip icon={s.cta.icon} tone="dark" />
                <h3 className={`${TITLE} !text-white`}>{s.cta.title}</h3>
              </div>
              <span className="inline-flex items-center gap-2 self-start border-b border-white/50 pb-0.5 text-[16px]">
                {s.cta.link.text}
                <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
              </span>
            </>
          );
          // hideUrl on a "#…" target: a button, so no address shows on hover
          const hide = s.cta.link.hideUrl && s.cta.link.href.startsWith("#");
          return (
            <li className="flex">
              {hide ? (
                <HashButton href={s.cta.link.href} className={cls}>
                  {body}
                </HashButton>
              ) : (
                <Link href={s.cta.link.href} className={cls}>
                  {body}
                </Link>
              )}
            </li>
          );
        })()}
      </ul>
    </Shell>
  );
}

export function Industries({ s }: { s: Of<"industries"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ul className="mt-52 grid list-none gap-x-6 gap-y-8 p-0 md:grid-cols-2 lg:grid-cols-3">
        {s.items.map((it) => (
          <li key={it.title} className="flex flex-col">
            <figure className="relative mb-5 aspect-[4/3] max-h-[270px] w-full overflow-hidden rounded-2xl bg-[#f2f2f9]">
              <img src={it.image.src} alt={it.image.alt} width={it.image.width} height={it.image.height} loading="lazy" className="size-full object-cover" />
              <span className="absolute left-4 top-4 z-[2] grid size-12 place-items-center rounded-lg bg-white text-primary shadow-[0_8px_16px_-6px_rgba(17,74,159,.35)]">
                <LucideIcon name={it.icon} className="size-6" strokeWidth={1.5} />
              </span>
            </figure>
            <h3 className={`mb-2 ${TITLE}`}>{it.title}</h3>
            <p className={BODY}>{it.text}</p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export function Steps({ s }: { s: Of<"steps"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ol className="mt-52 grid list-none gap-8 p-0 md:grid-cols-2 md:gap-10 lg:grid-cols-3 lg:gap-12">
        {s.items.map((st, i) => (
          <li key={st.title}>
            <p className="text-[48px] font-bold leading-none text-[#dae7f0] md:text-[62px]">{String(i + 1).padStart(2, "0")}</p>
            <h3 className={`${TITLE} mb-2 mt-4 md:mb-4 md:mt-6 lg:mb-5`}>{st.title}</h3>
            <p className={BODY}>{st.text}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export function Partners({ s }: { s: Of<"partners"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ul className="mt-52 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5 md:gap-4 [&>li:last-child:nth-child(odd)]:col-span-2 md:[&>li:last-child:nth-child(odd)]:col-span-1">
        {s.logos.map((l) => (
          <li key={l.src} className="flex h-[76px] items-center justify-center rounded-2xl border border-[#d3d3d3] bg-white px-4 py-4 md:h-[88px] md:px-3 lg:px-5 lg:py-[18px]">
            <img src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" className="block h-auto max-h-full w-auto max-w-full object-contain" />
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export function Why({ s }: { s: Of<"why"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      {s.lead && (
        <div
          className={`relative mt-52 overflow-hidden rounded-2xl p-6 pb-8 md:p-8 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-x-16 lg:gap-y-6 lg:px-14 lg:py-12 ${DARK}`}
        >
          <Squares />
          <span className="inline-block self-start rounded-full bg-linear-to-b from-[#fee5b4] to-[#e9cf55] px-3.5 py-1 text-[14px] text-[#6b4505] lg:col-span-2 lg:justify-self-start">
            {s.lead.badge}
          </span>
          <p className="mt-4 text-[56px] font-medium leading-none tracking-[-0.03em] md:text-[64px] lg:mt-0 lg:text-[96px]">
            {s.lead.prefix && (
              <>
                <small className="mb-3 block text-[16px] font-normal leading-[1.5] tracking-normal text-white/85">{s.lead.prefix}</small>{" "}
              </>
            )}
            {s.lead.value}
            {s.lead.prefix && " "}
            <small className="mt-3 block text-[16px] font-normal leading-[1.5] tracking-normal text-white/85">{s.lead.label}</small>
          </p>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[26px] lg:mt-0 lg:text-18 lg:leading-[1.6]">{s.lead.text}</p>
        </div>
      )}
      <ul className="mt-52 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {s.items.map((w) => (
          <li key={w.title} className={`flex flex-col gap-6 rounded-2xl p-6 ${TINT}`}>
            <Chip icon={w.icon} tone="white" />
            <div>
              <h3 className={TITLE}>{w.title}</h3>
              <p className={`mt-2 ${BODY}`}>{w.text}</p>
            </div>
          </li>
        ))}
        {s.highlight && (
          <li className={`relative flex flex-col gap-6 overflow-hidden rounded-2xl p-6 ${DARK}`}>
            <Squares />
            <p className="text-[56px] font-medium leading-none tracking-[-0.03em] md:text-[64px]">{s.highlight.value}</p>
            <div>
              <h3 className={`${TITLE} !text-white`}>{s.highlight.title}</h3>
              <p className={`mt-2 ${BODY} !text-white`}>{s.highlight.text}</p>
            </div>
          </li>
        )}
      </ul>
    </Shell>
  );
}

export function Amc({ s }: { s: Of<"amc"> }) {
  return (
    <section id={s.id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container grid gap-4 lg:grid-cols-2 lg:gap-6">
        <figure className="relative min-h-[280px] overflow-hidden rounded-2xl lg:min-h-[400px]">
          <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </figure>
        <div className="flex flex-col justify-center gap-5 rounded-2xl border border-[#e9e9e9] bg-[#fcfcfd] p-5 md:gap-6 md:p-8 xl:p-10">
          <HeadingTag text={s.heading} highlightLast={s.highlightLast} />
          <p className={BODY}>{s.text}</p>
          <div>
            <PrimaryButton text={s.button.text} href={s.button.href} hideUrl={s.button.hideUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Compliance({ s }: { s: Of<"compliance"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <div className="mt-52 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-12">
        <div className="flex flex-col justify-center gap-4">
          <p className="text-18 leading-[1.5] text-[#2e2e2e] lg:text-20">{s.lead}</p>
          <p className={BODY}>{s.text}</p>
          <div className="mt-4">
            <PrimaryButton text={s.button.text} href={s.button.href} hideUrl={s.button.hideUrl} />
          </div>
        </div>
        <div className="flex flex-col gap-5 rounded-2xl border border-[#d3d3d3] bg-white p-6 lg:p-8">
          <div className="flex items-center gap-4">
            <img src={s.card.logo.src} alt={s.card.logo.alt} width={s.card.logo.width} height={s.card.logo.height} loading="lazy" className="size-16 shrink-0 object-contain md:size-20" />
            <div>
              <b className="block text-20 font-medium text-[#2e2e2e]">{s.card.title}</b>
              <span className="text-[15px] text-paragraph">{s.card.sub}</span>
            </div>
          </div>
          <ul className="grid list-none gap-3 p-0">
            {s.card.checks.map((c) => (
              <li key={c} className={`flex items-start gap-3 ${BODY}`}>
                <CheckCircle className="mt-0.5 size-6 text-primary" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

export function Fundamentals({ s }: { s: Of<"fundamentals"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <div className="mt-52 grid gap-10">
        {s.groups.map((g) => (
          <div key={g.title}>
            <h3 className="mb-5 flex items-center gap-3 text-[18px] font-medium leading-[1.4] text-[#2e2e2e] md:text-20 lg:text-24">
              <i aria-hidden="true" className="size-2.5 bg-primary" />
              {g.title}
            </h3>
            {g.kind === "numbered" ? (
              <ol className="grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {g.items.map((it, i) => (
                  <li key={it.title} className={`flex flex-col gap-2 p-5 ${TINT_CARD}`}>
                    <span className="text-[13px] font-medium text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <h4 className="text-18 font-medium leading-[1.4] text-primary lg:text-20">{it.title}</h4>
                    <p className={BODY}>{it.text}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 md:[&>li:last-child:nth-child(odd)]:col-span-2 lg:[&>li:last-child:nth-child(odd)]:col-span-1">
                {g.items.map((it, i) => {
                  const dark = i === g.items.length - 1;
                  return (
                    <li key={it.title} className={`flex flex-col gap-5 rounded-2xl p-6 ${dark ? DARK : "border border-[#d3d3d3] bg-white"}`}>
                      <Chip icon={it.icon} tone={dark ? "dark" : "tint"} />
                      <div>
                        <h4 className={`${TITLE} ${dark ? "!text-white" : ""}`}>{it.title}</h4>
                        <p className={`mt-2 ${BODY} ${dark ? "!text-white" : ""}`}>{it.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function Related({ s }: { s: Of<"related"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ul className={`mt-52 grid list-none gap-4 p-0 md:grid-cols-2 ${s.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {s.items.map((r) => (
          <li key={r.href} className="flex">
            <Link
              href={r.href}
              className="group flex min-h-[150px] flex-1 flex-col gap-2.5 rounded-2xl border border-[#d3d3d3] bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.25)]"
            >
              <small className="text-[13px] uppercase tracking-[0.06em] text-primary">{r.kicker}</small>
              <b className="text-[18px] font-medium leading-[26px] tracking-[-0.03em] text-[#2e2e2e] lg:text-20 lg:leading-[28px]">{r.title}</b>
              <p className="text-[15px] leading-[24px] text-paragraph">{r.text}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[15px] text-primary">
                Explore
                <ArrowRight aria-hidden="true" className="size-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
