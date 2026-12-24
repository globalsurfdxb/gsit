import type { ReactNode } from "react";
import HashButton from "@/app/components/common/HashButton";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head, LinkItem } from "./types";
import { Chip, DARK, Squares, TINT } from "./ui";

interface Props {
  id?: string;
  head: Head;
  card: { icon: string; title: string; muted: string; text: string; link?: LinkItem & { hideUrl?: boolean }; titleAs?: "h3" | "p" }; // link.hideUrl: optional, same-page "#…" link as a button, no address on hover // titleAs: optional, the card title's tag (default h3, same look) // link: optional (the AI agents security card has none)
  caption: string; // empty: no caption line
  art?: ReactNode; // optional illustration in the card instead of the icon chip (AI agents security shield)
  steps: { icon: string; meta: string; title: string; text: string }[];
  subtitleClass?: string; // width of the section description (default max-w-[52ch]; the BaaS page uses 46ch)
}

// "What we do": a navy summary card beside the "How we deliver" steps, joined by a dashed line
export default function Deliver({ id, head, card, caption, steps, art, subtitleClass = "max-w-[52ch]" }: Props) {
  const CardTitle = card.titleAs ?? "h3";
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-3 md:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
          <article className={`relative flex flex-col justify-between gap-8 overflow-hidden rounded-2xl p-4 md:p-6 lg:p-8 ${DARK}`}>
            <Squares />
            {art ? <div className="relative">{art}</div> : <Chip icon={card.icon} dark />}
            <div className="relative">
              <CardTitle className="text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-24 lg:leading-[1.5]">
                <span className="block">{card.title}</span>
                {card.muted && <span className="block text-white/70">{card.muted}</span>}
              </CardTitle>
              <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.5] 3xl:text-[18px] 3xl:leading-[1.445]">{card.text}</p>
            </div>
            {card.link && (() => {
              const linkClass = "group relative inline-flex items-center gap-2 self-start border-b border-white/50 pb-1 text-[16px] font-medium text-white";
              const inner = (
                <>
                  {card.link!.text}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </>
              );
              const { href, hideUrl } = card.link!;
              return hideUrl && href.startsWith("#") && href.length > 1 ? (
                <HashButton href={href} className={linkClass}>{inner}</HashButton>
              ) : (
                <a href={href} className={linkClass}>{inner}</a>
              );
            })()}
          </article>

          <div className={`rounded-2xl max-sm:px-3! px-5 py-2 lg:px-8 ${TINT}`}>
            {caption ? <p className="pt-5 text-[14px] uppercase tracking-[0.04em] text-paragraph">{caption}</p> : <div className="pt-3" />}
            <ol className="list-none p-0">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`relative grid grid-cols-[42px_minmax(0,1fr)] gap-4 py-5 lg:gap-5 ${i ? "after:absolute after:right-0 after:top-0 after:left-[58px] after:h-px after:bg-[#dfe6f3] after:content-[''] lg:after:left-[62px]" : ""} ${
                    i < steps.length - 1
                      ? "before:absolute before:-bottom-[22px] before:left-[20.5px] before:top-[66px] before:w-px before:bg-[repeating-linear-gradient(180deg,#c7d9fb_0_5px,transparent_5px_10px)] before:content-['']"
                      : ""
                  }`}
                >
                  <Chip icon={s.icon} size="sm" />
                  <div>
                    {s.meta && <p className="text-[14px] text-paragraph">{s.meta}</p>}
                    <h3 className="mt-1 text-[20px] font-medium leading-[1.4] tracking-[-0.03em] text-primary lg:text-[22px]">{s.title}</h3>
                    <p className="mt-1.5 text-[16px] leading-[1.55] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
