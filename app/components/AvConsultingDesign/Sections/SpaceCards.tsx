import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface SpaceCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  linkText: string; // e.g. "Plan this space"
  columns?: 3 | 5; // cards per row on wide screens (default 5)
  spaces: { title: string; text: string; href: string; linkText?: string }[]; // linkText overrides the shared one
}

interface Props {
  data: SpaceCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  // Cards whose href is on the same page ("#…") use a button instead of a link, so no address shows on hover.
  // The button covers the whole card, so the card stays clickable everywhere. Left off: link cards as before.
  hideUrls?: boolean;
  id?: string; // optional anchor for in-page links, e.g. a hero button
}

// Room types as link cards: title, a short line and a "Plan this space" link; the card tints on hover
const cardClass =
  "group flex min-w-0 flex-col gap-4 rounded-[10px] border border-[#e3e3e3] bg-white p-4 md:p-6 transition-colors duration-300 hover:border-primary hover:bg-[#eef4fd]";

export default function SpaceCards({ data, variant, subtitleClass, hideUrls = false, id }: Props) {
  return (
    <section id={id} className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className={`mt-52 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${data.columns === 3 ? "" : "xl:grid-cols-5"}`}>
          {data.spaces.map((s) => {
            const body = (
              <>
                <h3 className="text-24 font-normal leading-[1.4] tracking-[-0.02em] text-[#4a4a4a] transition-colors group-hover:text-primary">{s.title}</h3>
                <p className="text-18 text-paragraph/60 transition-colors group-hover:text-paragraph">{s.text}</p>
              </>
            );
            const cue = (
              <>
                {s.linkText ?? data.linkText}
                <ArrowRight strokeWidth={1} aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            );
            const cueClass = "mt-auto flex items-center justify-between gap-3 pt-2 text-[17px] text-primary";

            // Same-page target as a button (data-href is read by the page's enquiry form); its ::after covers the card
            if (hideUrls && s.href.startsWith("#")) {
              return (
                <div
                  key={s.title}
                  className={`${cardClass} relative has-[button:focus-visible]:border-primary has-[button:focus-visible]:bg-[#eef4fd]`}
                >
                  {body}
                  <button
                    type="button"
                    data-href={s.href}
                    aria-label={`${s.linkText ?? data.linkText}: ${s.title}`}
                    className={`${cueClass} w-full cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[10px] after:content-['']`}
                  >
                    {cue}
                  </button>
                </div>
              );
            }

            return (
              <Link key={s.title} href={s.href} className={cardClass}>
                {body}
                <span className={cueClass}>{cue}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
