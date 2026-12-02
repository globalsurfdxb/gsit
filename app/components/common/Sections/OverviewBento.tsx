/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface BentoTile {
  variant: "photo" | "dark" | "light";
  image?: string;
  alt?: string;
  big?: string;
  logo?: { src: string; alt: string }; // brand lockup shown at the top of a light/dark tile
  title: string;
  dim: string;
  text: string[];
  chips?: string[]; // small tags under the text
  note?: string; // footnote at the bottom of the tile, above a rule
}

export interface BentoData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: BentoTile[];
  // "four": four tiles, the first spanning two rows and the last two columns (e.g. Synology partner page)
  // "five": five tiles, the first spanning two rows beside a 2×2 grid (e.g. AV consulting page)
  layout?: "four" | "five";
}

interface Props {
  data: BentoData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

const LIGHT = "bg-[#f6fbff]";
const DARK = "bg-linear-[143.49deg,#1a2e6e_3.29%,#2f5fd6_94.24%]";

export default function OverviewBento({ data, variant, subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div
          className={`mt-52 grid gap-3 ${
            data.layout === "five"
              ? "md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr] lg:auto-rows-[minmax(230px,auto)]"
              : "lg:grid-cols-[1.25fr_1fr_1fr] lg:auto-rows-[minmax(300px,auto)]"
          }`}
        >
          {data.data.map((tile, i) => {
            const isPhoto = tile.variant === "photo";
            const isDark = tile.variant === "dark";
            const last = i === data.data.length - 1;
            const span =
              data.layout === "four"
                ? i === 0 ? "lg:row-span-2" : last ? "lg:col-span-2" : ""
                : data.layout === "five"
                  ? i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""
                  : "";

            return (
              <article
                key={i}
                className={`min-w-0 rounded-2xl ${span} ${
                  isPhoto
                    ? "overflow-hidden border border-[#efefef] bg-white"
                    : `flex flex-col justify-between gap-5 p-6 ${isDark ? DARK : LIGHT}`
                }`}
              >
                {isPhoto && tile.image && (
                  <img
                    src={tile.image}
                    alt={tile.alt ?? ""}
                    loading="lazy"
                    className="aspect-[372/300] w-full object-cover"
                  />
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

                <div className={isPhoto ? "grid gap-2 px-6 pb-6 pt-5" : "flex flex-col justify-between h-full gap-2.5"}>
                  <h3
                    className={`text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-[24px] lg:leading-[1.35] ${
                      isDark ? "text-white" : "text-[#111]"
                    }`}
                  >
                    {tile.title}
                    <span className={`block ${isDark ? "opacity-70" : "opacity-50"}`}>{tile.dim}</span>
                  </h3>
                  {tile.text.map((t, j) => (
                    <p key={j} className={`text-16 ${isDark ? "text-white/80" : "text-paragraphlte"}`}>
                      {t}
                    </p>
                  ))}
                  {tile.chips && (
                    <div className="flex flex-wrap gap-1.5">
                      {tile.chips.map((c) => (
                        <span key={c} className="whitespace-nowrap rounded-full border border-[#dce5f5] bg-white px-[11px] py-[5px] text-[12.5px] font-medium text-primary">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                  {tile.note && (
                    <p className={`mt-auto border-t pt-3.5 text-[14px] ${isDark ? "border-white/20 text-white/80" : "border-[#dde4f2] text-primary"}`}>{tile.note}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
