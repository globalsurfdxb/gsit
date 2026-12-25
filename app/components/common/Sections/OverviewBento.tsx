/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CustomButton from "@/app/components/common/CustomButton";
import HashButton from "@/app/components/common/HashButton";
import { Linked } from "@/app/components/common/TextLinks";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface BentoTile {
  variant: "photo" | "dark" | "light";
  image?: string;
  alt?: string;
  big?: string;
  logo?: { src: string; alt: string }; // brand lockup shown at the top of a light/dark tile
  title: string;
  dim: string;
  dimAsText?: boolean; // opt-in: the dim line sits under the <h3> as plain text, not inside the heading (same look)
  dimSpaced?: boolean; // opt-in: a space between the title and the dim line, so the <h3> text reads as one sentence (same look)
  noHeading?: boolean; // opt-in: no <h3> at all, for a photo tile with no caption (no empty heading in the HTML; same look)
  text: string[];
  chips?: string[]; // small tags under the text
  note?: string; // footnote at the bottom of the tile, above a rule
  noteLabel?: string; // bold lead-in to the note, e.g. "How we stop it:"
  icon?: string; // lucide name or raw SVG markup, shown in a square at the top left
  label?: string; // small uppercase pill at the top right, e.g. "Threat 01"
  list?: string[]; // ticked lines under the text
  tall?: boolean; // "side" layout: this tile runs down the third column ("side4": the fourth)
  links?: { text: string; href?: string }[]; // phrases in the text that link to another page
  button?: { text: string; href: string; hideUrl?: boolean }; // button at the bottom of the tile; hideUrl (optional): same-page "#…" href as a button, no address on hover
  textAfterList?: boolean; // the text follows the ticked list, e.g. "If you answered yes…" under a quick check
  href?: string; // the whole tile links here (its title is the link), e.g. "Your Industry" → the enquiry form
  hideUrl?: boolean; // optional, same-page href ("#…"): a button instead of a link, so no address shows on hover
  link?: { text: string; href: string }; // text link with an arrow under the list, e.g. "Compare SD-WAN platforms"
  risk?: boolean; // optional (light tiles): red "Risk 01" tag and red outlined icon, like the risk cards (device encryption)
}

export interface BentoData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: BentoTile[];
  // "four": four tiles, the first spanning two rows and the last two columns (e.g. Synology partner page)
  // "five": five tiles, the first spanning two rows beside a 2×2 grid (e.g. AV consulting page)
  // "side": tiles three to a row, the tall tile filling the third column of the first two rows (e.g. email security)
  // "row": equal tiles four to a row (e.g. "Why GS IT", the first tile dark)
  // "side4": tiles three to a row beside a tall tile in the fourth column (e.g. AI application security)
  layout?: "four" | "five" | "side" | "side4" | "row";
}

interface Props {
  data: BentoData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  children?: React.ReactNode; // extra content under the grid, e.g. a call-to-action band
}

const LIGHT = "bg-[#f6fbff]";
const DARK = "bg-linear-[143.49deg,#1a2e6e_3.29%,#2f5fd6_94.24%]";

export default function OverviewBento({ data, variant, subtitleClass, children }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div
          className={`mt-52 grid gap-3 ${
            data.layout === "five"
              ? "md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr] lg:auto-rows-[minmax(230px,auto)]"
              : data.layout === "side"
                ? "md:grid-cols-2 md:gap-6 lg:grid-cols-3"
                : data.layout === "side4"
                  ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : data.layout === "row"
                    ? "md:grid-cols-2 xl:grid-cols-4"
                    : "lg:grid-cols-[1.25fr_1fr_1fr] lg:auto-rows-[minmax(300px,auto)]"
          }`}
        >
          {data.data.map((tile, i) => {
            const isPhoto = tile.variant === "photo";
            const isDark = tile.variant === "dark";
            const risk = !!tile.risk && !isDark;
            const last = i === data.data.length - 1;
            const paragraphs = (
                  <div className={`flex flex-col gap-3 `}>
                    {tile.text.map((t, j) => (
                    <p key={j} className={`text-18 ${isDark ? "text-white/80" : "text-paragraphlte"}`}>
                      {tile.links ? <Linked value={{ text: t, links: tile.links }} className={isDark ? "text-white underline underline-offset-[3px]" : undefined} /> : t}
                    </p>
                  ))}
                  </div>
            );
            const span =
              data.layout === "four"
                ? i === 0 ? "lg:row-span-2" : last ? "lg:col-span-2" : ""
                : data.layout === "five"
                  ? i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""
                  : data.layout === "side" && tile.tall
                    ? "md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1"
                    : data.layout === "side4" && tile.tall
                      ? "md:col-span-2 lg:col-span-3 xl:col-span-1 xl:col-start-4 xl:row-span-2 xl:row-start-1"
                      : "";

            return (
              <article
                key={i}
                className={`min-w-0 rounded-2xl ${tile.href ? "relative" : ""} ${span} ${
                  isPhoto
                    ? "overflow-hidden border border-[#efefef] bg-white"
                    : `flex flex-col justify-between gap-5 p-4 md:p-6 ${isDark ? DARK : risk ? "border border-[#f0f0f5] bg-[#fafafd]" : LIGHT}`
                }`}
              >
                {isPhoto && tile.image && (
                  <img
                    src={tile.image}
                    alt={tile.alt ?? ""}
                    loading="lazy"
                    className={`aspect-[372/200] lg:aspect-[372/300] w-full object-cover ${data.layout === "five" ? "lg:aspect-auto h-full lg:h-full" : ""}`}
                  />
                )}

                {(tile.icon || tile.label) && (
                  <div className="flex items-center justify-between gap-3">
                    {tile.icon && (
                      <span
                        className={`grid size-[52px] shrink-0 place-items-center rounded-lg sm:size-[58px] ${
                          isDark ? "bg-white/14 text-white" : risk ? "border border-colorred/15 bg-white text-colorred" : "bg-white text-primary"
                        }`}
                      >
                        <LucideIcon name={tile.icon} className="size-6" strokeWidth={1.5} />
                      </span>
                    )}
                    {tile.label && risk && (
                      <span className="inline-flex items-center gap-2 whitespace-nowrap text-[14px] uppercase leading-[1.4] tracking-[0.02em] text-colorred">
                        <span aria-hidden="true" className="size-2 bg-colorred" />
                        {tile.label}
                      </span>
                    )}
                    {tile.label && !risk && (
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-medium uppercase leading-[1.4] tracking-[0.04em] ${
                          isDark ? "bg-white/14 text-white" : "bg-white text-primary"
                        }`}
                      >
                        {tile.label}
                      </span>
                    )}
                  </div>
                )}

                {tile.logo && (
                  <img src={tile.logo.src} alt={tile.logo.alt} loading="lazy" className="h-auto w-[200px] self-start" />
                )}

                {tile.big && (
                  <p
                    className={`text-[clamp(40px,5vw,64px)] font-normal leading-none tracking-[-0.04em] ${
                      isDark ? "text-white" : "text-primary"
                    }`}
                  >
                    {tile.big}
                  </p>
                )}

                <div className={isPhoto ? "grid p-4" : `flex flex-col gap-2.5 ${tile.list ? "" : "h-full justify-between"}`}>
                  {!tile.noHeading && (() => {
                  const titleCls = `text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-[24px] lg:leading-[1.35] ${
                    isDark ? "text-white" : "text-[#111]"
                  }`;
                  const dim = <span className={`block ${isDark ? "opacity-70" : "opacity-50"}`}>{tile.dim}</span>;
                  const titleContent =
                    tile.href && tile.hideUrl && tile.href.startsWith("#") ? (
                      <HashButton href={tile.href} className="after:absolute after:inset-0 after:rounded-2xl">
                        {tile.title}
                      </HashButton>
                    ) : tile.href ? (
                      <Link href={tile.href} className="after:absolute after:inset-0 after:rounded-2xl">
                        {tile.title}
                      </Link>
                    ) : (
                      tile.title
                    );
                  return tile.dimAsText ? (
                    <div className={titleCls}>
                      <h3>{titleContent}</h3>
                      <p>{dim}</p>
                    </div>
                  ) : (
                    <h3 className={titleCls}>
                      {titleContent}
                      {tile.dimSpaced && " "}
                      {dim}
                    </h3>
                  );
                  })()}
                  {!tile.textAfterList && paragraphs}
                  {tile.list && (
                    <ul className="mt-2.5 flex list-none flex-col gap-2.5 p-0">
                      {tile.list.map((l) => (
                        <li key={l} className={`flex items-start gap-2.5 text-16 ${isDark ? "text-white" : "text-paragraph"}`}>
                          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[3px] size-[18px] shrink-0">
                            <circle cx="16" cy="16" r="12" />
                            <path d="m11 16 3.5 3.5L21 13" />
                          </svg>
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                  {tile.link && (
                    <Link
                      href={tile.link.href}
                      className={`group/more inline-flex items-center gap-1.5 self-start pt-1.5 text-[15px] font-medium hover:underline ${isDark ? "text-white" : "text-primary"}`}
                    >
                      {tile.link.text}
                      <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
                    </Link>
                  )}
                  {tile.textAfterList && paragraphs}
                  {tile.chips && (
                    <div className="flex flex-wrap gap-1.5">
                      {tile.chips.map((c) => (
                        <span key={c} className="whitespace-nowrap rounded-full border border-[#dce5f5] bg-white px-[11px] py-[5px] text-[12.5px] font-medium text-primary">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                  {tile.button && (
                    <CustomButton
                      text={tile.button.text}
                      href={tile.button.href}
                      hideUrl={tile.button.hideUrl}
                      icon="/assets/images/icons/fullarrow.svg"
                      bgButton={isDark ? "bg-white" : "bg-primary"}
                      dark={!isDark}
                      className="mt-4 self-start"
                    />
                  )}
                  {tile.note && (
                    <p className={`mt-auto border-t pt-3.5 text-[14px] ${isDark ? "border-white/20 text-white/80" : "border-[#dde4f2] text-primary"}`}>
                      {tile.noteLabel && <strong className="font-medium">{tile.noteLabel}</strong>} {tile.note}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {children}
      </div>
    </section>
  );
}
