import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import HeadingTag from "@/app/components/common/HeadingTag";
import SectionTag from "@/app/components/common/SectionTag";
import CustomButton from "@/app/components/common/CustomButton";
import HashButton from "@/app/components/common/HashButton";
import LucideIcon from "@/app/components/common/LucideIcon";
import OnePartnerSection from "@/app/components/ItAmcDubai/OnePartnerSection";
import PhotoFrame from "./PhotoFrame";
import type { CtaBar, Head, InfoBox, Rich, Section } from "./types";

// Section bodies for the Managed IT pages that have no close match among the existing components

const ARROW = "/assets/images/icons/fullarrow.svg";
type Of<T extends Section["type"]> = Extract<Section, { type: T }>;

const VARIANT = { split: "defaultBorder", stack: "subtitle", stackRule: "subtitleBorder" } as const;

// SectionHeader settings for a Head, shared with the reused IT AMC sections
export function headerProps(head: Head) {
  const variant = VARIANT[head.variant ?? "split"];
  return {
    data: { tag: head.tag, heading: head.heading, highlightLast: head.highlightLast, subhead: head.subhead },
    variant,
    subtitleClass: variant === "defaultBorder" ? "max-w-[52ch]" : "w-full !mt-4 max-w-[110ch]",
  };
}

export function Shell({ id, head, children }: { id?: string; head: Head; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader {...headerProps(head)} />
        {children}
      </div>
    </section>
  );
}

// Paragraph with its link phrases turned into links
export function RichText({ r, className = "" }: { r: Rich; className?: string }) {
  let parts: React.ReactNode[] = [r.text];
  for (const l of r.links ?? []) {
    parts = parts.flatMap((p): React.ReactNode[] => {
      if (typeof p !== "string" || !p.includes(l.text)) return [p];
      const [before, ...rest] = p.split(l.text);
      return [
        before,
        <Link key={l.href + l.text} href={l.href} className="font-medium text-primary underline-offset-2 hover:underline">
          {l.text}
        </Link>,
        rest.join(l.text),
      ];
    });
  }
  return <p className={className}>{parts}</p>;
}

function TickItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[16px] leading-[1.5] text-paragraph md:text-18">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#dff1e6] text-[#3f9b67]">
        <Check aria-hidden="true" strokeWidth={2.4} className="size-3.5" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function CtaBarView({ c }: { c: CtaBar }) {
  return (
    <div className=" flex flex-col gap-5 rounded-2xl bg-primary p-5 text-white md:flex-row md:items-center md:justify-between md:gap-8 md:p-6   lg:px-8">
      <div>
        {c.kicker && <p className="mb-1 text-[16px] text-white/85">{c.kicker}</p>}
        <h3 className="text-20 font-medium leading-[1.4] lg:text-24">{c.title}</h3>
        <p className="mt-1.5 text-[16px] leading-[1.5] text-white/90 lg:text-18">{c.text}</p>
      </div>
      {(() => {
        // hideUrl (opt-in): same-page target as a button, so no address shows on hover
        const cls = "inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[16px] text-primary transition-colors hover:bg-[#eef5ff] md:self-center";
        const inner = (
          <>
            {c.button.mobileText ? (
              // Phones show the short label; the full text stays in the HTML and for screen readers
              <span>
                <span aria-hidden="true" className="md:hidden">{c.button.mobileText}</span>
                <span className="max-md:sr-only">{c.button.text}</span>
              </span>
            ) : (
              c.button.text
            )}
            <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
          </>
        );
        return c.button.hideUrl ? (
          <HashButton href={c.button.href} className={cls}>{inner}</HashButton>
        ) : (
          <Link href={c.button.href} className={cls}>{inner}</Link>
        );
      })()}
    </div>
  );
}

export function InfoBoxView({ b }: { b: InfoBox }) {
  return (
    <div className="mt-6 grid gap-5 lg:py-10 items-baseline rounded-2xl border border-[#e3e3e3] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(17,74,159,.35)] md:p-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      <div className="flex flex-col items-start gap-3">
        <h3 className="text-20 font-medium leading-[1.4] text-primary lg:text-24">{b.title}</h3>
        {/* Each "\n" line is its own paragraph; links use Next Link (client-side, no page refresh) */}
        <div>
          {b.text.split("\n").map((line, i) => (
            <RichText
              key={i}
              r={{ text: line, links: b.links }}
              className={`${i > 0 ? "mt-2" : ""} text-[16px] max-w-[52ch] leading-[1.6] text-paragraph md:text-18`}
            />
          ))}
        </div>
        {b.button && (
          <div className="mt-2">
            {/* hideUrl (opt-in): same-page target as a button, so no address shows on hover; shortText (opt-in): label used when the full one would wrap */}
            <CustomButton text={b.button.text} shortText={b.button.shortText} href={b.button.href} hideUrl={b.button.hideUrl} icon={ARROW} bgButton="bg-primary" dark />
          </div>
        )}
      </div>
      <ul className="grid list-none content-center gap-x-6 gap-y-3 p-0 sm:grid-cols-2 md:gap-y-4">
        {b.checks.map((c) => (
          <TickItem key={c}>{c}</TickItem>
        ))}
      </ul>
    </div>
  );
}

export function Intro({ s }: { s: Of<"intro"> }) {
  const o = s.overview;
  const b = s.benefits;
  return (
    <section id={s.id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <div className={o.images?.length ? "grid gap-8 lg:grid-cols-2 lg:gap-12" : ""}>
          <div className="flex flex-col justify-center">
            <SectionTag text={o.tag} />
            <div className="my-4 lg:my-6">
              <HeadingTag as="h2" text={o.heading} highlightLast={o.highlightLast} className="text-heading lg:whitespace-pre-line" />
            </div>
            <div className="flex flex-col gap-4">
              {o.paragraphs.map((p) => (
                <RichText key={p.text} r={p} className="text-18 text-paragraph" />
              ))}
            </div>
          </div>
          {o.images?.length ? <PhotoFrame images={o.images} /> : null}
        </div>
        {b && (
          <>
        <hr className="my-10 text-color-border lg:my-14" />
        <OnePartnerSection
          header={b.head}
          cards={b.cards.map((c, i) => ({ id: String(i), ...c }))}
          cardHeading={b.cardHeading}
          resultBox={b.outcome}
        />
          </>
        )}
      </div>
    </section>
  );
}

export function IconGrid({ s }: { s: Of<"iconGrid"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ul className="mt-52 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {s.items.map((it) => (
          <li key={it.title} className="flex flex-col gap-4 rounded-2xl p-1 sm:p-4 lg:p-4">
            <span className="grid size-11 place-items-center rounded-[10px] bg-[#eef3fa] text-primary lg:size-[48px]">
              <LucideIcon name={it.icon} strokeWidth={1.4} className="size-6" />
            </span>
            <div>
              <h3 className="text-20 font-normal leading-[1.4] tracking-[-0.03em] text-primary lg:text-24">{it.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-paragraph">{it.text}</p>
            </div>
          </li>
        ))}
        <li className="flex">
          {(() => {
            // hideUrl (opt-in): same-page target as a button, so no address shows on hover
            const cls = "group relative flex min-h-[200px] flex-1 flex-col justify-end gap-2 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] p-5 text-white lg:p-6";
            const inner = (
              <>
                <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-[10px] bg-white text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:size-12">
                  <ArrowUpRight aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="text-20 font-normal leading-[1.4] lg:text-24">{s.last.title}</h3>
                <p className="text-[16px] leading-[1.6] text-white/90">{s.last.text}</p>
              </>
            );
            return s.last.hideUrl ? (
              <HashButton href={s.last.href} className={cls}>{inner}</HashButton>
            ) : (
              <Link href={s.last.href} className={cls}>{inner}</Link>
            );
          })()}
        </li>
      </ul>
    </Shell>
  );
}

export function Steps({ s }: { s: Of<"steps"> }) {
  const four = s.items.length === 4;
  return (
    <Shell id={s.id} head={s.head}>
      <ol className={`mt-52 grid list-none gap-x-8 gap-y-8 p-0 sm:grid-cols-2 md:gap-y-10 ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {s.items.map((st, i) => (
          <li key={st.title}>
            <p className="text-[44px] font-bold leading-none text-[#dae7f0] md:text-[54px]">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mb-2 mt-4 text-20 font-normal leading-[1.4] text-primary md:mt-5 lg:text-24">{st.title}</h3>
            <p className="text-[16px] leading-[1.6] text-[#9a9a9a] md:text-18">{st.text}</p>
          </li>
        ))}
      </ol>
      {s.cards && (
        <div className="mt-10 md:mt-12">
          <h3 className="mb-3 text-20 font-medium leading-[1.5] text-primary md:mb-4 lg:text-24">{s.cards.title}</h3>
          <p className="mb-6 text-18 text-paragraph">{s.cards.text}</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {s.cards.items.map((c) => (
              <div key={c.title} className="flex items-start rounded-[16px] p-5 md:p-6" style={{ background: c.gradient }}>
                <div className="w-full">
                  <LucideIcon name={c.icon} strokeWidth={1.5} className="size-7 text-primary md:size-8" />
                  <div className="mt-4 flex flex-col gap-4 lg:mt-6">
                    <h4 className="text-18 font-semibold text-primary">{c.title}</h4>
                    <p className="text-[16px] leading-[1.4] text-paragraph">{c.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {s.box && <InfoBoxView b={s.box} />}
    </Shell>
  );
}

export function GradientCards({ s }: { s: Of<"gradientCards"> }) {
  return (
    <section id={s.id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <OnePartnerSection header={s.head} cards={s.cards.map((c, i) => ({ id: String(i), ...c }))} columns={3} cardHeading={s.cardHeading} />
        {s.cta && <CtaBarView c={s.cta} />}
      </div>
    </section>
  );
}

export function Why({ s }: { s: Of<"why"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <ul className="mt-52 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {s.items.map((w, i) => (
          <li key={w.title} className="flex flex-col gap-4 rounded-2xl border-t-2 border-primary bg-[#f5f9fc] p-5 lg:p-6">
            <div className="flex items-start justify-between">
              <span className="grid size-11 place-items-center rounded-[10px] bg-[#e6eef8] text-primary">
                <LucideIcon name={w.icon} strokeWidth={1.4} className="size-6" />
              </span>
              <span className="text-[28px] font-bold leading-none text-[#dae7f0] lg:text-[32px]">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <h3 className="text-20 font-normal leading-[1.4] tracking-[-0.03em] text-primary lg:text-24">{w.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-paragraph">{w.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
