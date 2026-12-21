/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";
import CustomButton from "@/app/components/common/CustomButton";
import DiagramScroller from "@/app/components/Cabling/AudioVideoCabling/section/DiagramScroller";
import { ArrowRight } from "lucide-react";
import { platformLogos } from "../shared";

export type PlatformKey = keyof typeof platformLogos;

export interface FeatureGridData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  // A card has an icon, or a product image (kit cards, e.g. MAXHUB capture systems) with an optional list such as "In its box"
  data: {
    icon?: string;
    image?: string;
    alt?: string;
    title: string;
    description: string;
    highlight?: boolean;
    label?: string; // small uppercase line above an image card's title, e.g. "Share" (Clevertouch app cards); on icon cards a blue line such as "Stage 1"
    outcome?: string; // icon cards: short result line with an arrow at the bottom, e.g. "Fewer trips to each room are needed."
    list?: { label: string; items: string[] };
    badge?: { text: string; included?: boolean }; // icon cards: small pill after the title, e.g. "Optional" or green "Included" (Sophos pages)
  }[];
  imageFit?: "cover"; // image cards show a full-bleed photo instead of a contained product shot
  platforms?: { title: string; logos: PlatformKey[] }; // certified platform logos under the grid
  columns?: 2 | 4; // two or four cards per row on wide screens (default three)
  diagram?: { svg: string; label: string }; // inline SVG drawing above the cards; label is its text description
  note?: { title: string; text: string; icon?: string; button?: { text: string; href: string } }; // highlight box under the cards; icon and button optional
  table?: { columns: string[]; rows: string[][] }; // table above the cards; the first cell of each row is bold (Sophos access points: power guide)
  gradient?: boolean; // icon cards fill white to pale blue (OneScreen "Models by Room Type")
  plain?: boolean; // icon cards have no fill, just the border (OneScreen "Buying guide")
  hover?: boolean; // icon cards tint and the icon fills blue on hover (Sophos category pages)
}

interface Props {
  data: FeatureGridData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function FeatureGrid({ data, variant, subtitleClass }: Props) {
  const { platforms, diagram, note } = data;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {diagram && (
          // Wide drawing: scrolls sideways on phones instead of shrinking the labels.
          // DiagramScroller adds a slim themed scroll bar, shown only while the drawing overflows.
          <div className="mt-52 rounded-2xl border border-[#efefef] bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] p-[clamp(12px,2vw,28px)]">
            <DiagramScroller barClassName="h-1">
              <div
                role="img"
                aria-label={diagram.label}
                className="[&_svg]:block [&_svg]:h-auto [&_svg]:w-full [&_svg]:min-w-[680px]"
                dangerouslySetInnerHTML={{ __html: diagram.svg }}
              />
            </DiagramScroller>
          </div>
        )}

        {data.table && (
          <div className="mt-52 overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-2xl border border-[#efefef] bg-white text-left text-16">
              <thead>
                <tr>
                  {data.table.columns.map((c) => (
                    <th key={c} className="border-b border-[#efefef] bg-[#eef5ff] px-[22px] py-[18px] align-top font-medium text-primary">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.table.rows.map((r, i) => (
                  <tr key={r[0]}>
                    {r.map((cell, j) => (
                      <td
                        key={j}
                        className={`px-[22px] py-[18px] align-top ${i < data.table!.rows.length - 1 ? "border-b border-[#efefef]" : ""} ${
                          j === 0 ? "font-medium text-[#111]" : "text-paragraph"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div
          className={`${diagram ? "mt-3" : data.table ? "mt-6" : "mt-52"} grid gap-3 md:grid-cols-2 ${
            data.columns === 4 ? "min-[1100px]:grid-cols-4" : data.columns === 2 ? "" : "min-[1100px]:grid-cols-3"
          }`}
        >
          {data.data.map((item) =>
            item.image ? (
              <article key={item.title} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white">
                <div className={`relative ${data.columns === 2 ? "aspect-[16/7]" : "aspect-video"} border-b border-[#efefef] ${data.imageFit === "cover" ? "overflow-hidden bg-[#f3f6ff]" : "bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff]"}`}>
                  <img
                    src={item.image}
                    alt={item.alt ?? ""}
                    loading="lazy"
                    className={
                      data.imageFit === "cover"
                        ? "absolute inset-0 h-full w-full object-cover"
                        : "absolute left-[10%] top-[12%] h-[76%] w-[80%] object-contain mix-blend-multiply"
                    }
                  />
                </div>
                <div className="grid content-start gap-2.5 p-4 lg:px-6 lg:pb-6 lg:pt-[22px]">
                  {item.label && <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-primary">{item.label}</p>}
                  <h3 className="text-20 font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{item.title}</h3>
                  <p className="text-16 text-paragraph">{item.description}</p>
                  {item.list && (
                    <>
                      <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.06em] text-primary">{item.list.label}</p>
                      <ul className="grid gap-1.5 text-[14.5px] text-paragraph">
                        {item.list.items.map((li) => (
                          <li key={li} className="grid grid-cols-[14px_1fr] gap-2.5">
                            <i aria-hidden="true" className="mt-[9px] size-1.5 bg-primary" />
                            {li}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            ) : (
            <article
              key={item.title}
              className={`flex min-w-0 flex-col gap-3.5 rounded-2xl border p-6 ${
                data.gradient ? "border-[#e8e8e8] bg-linear-to-b from-white to-[#f6f8fd]" : data.plain ? "border-[#efefef] bg-white" : "border-[#efefef] bg-[#fcfcfc]"
              } ${data.hover ? "group transition-[border-color,background] duration-300 hover:border-[#c7d9fb] hover:bg-linear-to-b hover:from-[#f2f2f9] hover:to-[#f3f6ff]" : ""}`}
            >
              <span
                className={`grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary ${
                  data.hover ? "transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-primary group-hover:bg-primary group-hover:text-white" : ""
                }`}
              >
                <SvgIcon markup={item.icon ?? ""} className="size-5.5" />
              </span>
              {item.label && <p className="mb-2 text-[14px] font-semibold text-primary">{item.label}</p>}
              <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">
                {item.title}
                {item.badge && (
                  <>
                    {" "}
                    <span
                      className={`inline-block whitespace-nowrap rounded-3xl border px-2.5 py-0.5 align-[3px] text-[12.5px] font-normal leading-[18px] tracking-normal ${
                        item.badge.included ? "border-[#d4ecd9] bg-[#eef8f0] text-[#0a7a1e]" : "border-[#d7e6fb] bg-[#eef5ff] text-primary"
                      }`}
                    >
                      {item.badge.text}
                    </span>
                  </>
                )}
              </h3>
              <p className="text-18 text-paragraph">{item.description}</p>
              {item.outcome && (
                <p className="mt-auto flex items-start gap-2 border-t border-[#efefef] pt-3.5 text-16 text-primary">
                  <ArrowRight aria-hidden="true" strokeWidth={1.4} className="mt-[3px] size-4 shrink-0" />
                  {item.outcome}
                </p>
              )}
            </article>
            ),
          )}
        </div>

        {note && (
          note.button || note.icon ? (
            // Band with an icon and a link button, e.g. "Need servers as well as storage?"
            <div className="mt-3 flex flex-col items-start gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-5 md:flex-row md:items-center md:gap-6 md:px-7 md:py-6">
              {note.icon && (
                <span className="grid size-[58px] flex-none place-items-center rounded-[10px] bg-white text-primary">
                  <SvgIcon markup={note.icon} className="size-6" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-[22px] font-normal leading-[1.3] tracking-[-0.02em] text-primary">{note.title}</h3>
                <p className="text-16 text-paragraph">{note.text}</p>
              </div>
              {note.button && (
                <CustomButton text={note.button.text} icon="ArrowRight" bgButton="bg-primary" dark href={note.button.href} />
              )}
            </div>
          ) : (
          <div className="mt-3 grid items-center gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-5 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-x-[clamp(40px,5vw,80px)] lg:px-[30px] lg:py-[22px]">
            <h3 className="text-[clamp(19px,0.5vw_+_15px,22px)] font-medium text-[#111] lg:whitespace-nowrap">{note.title}</h3>
            <p className="text-16 text-paragraph">{note.text}</p>
          </div>
          )
        )}

        {platforms && (
          <div className="mt-5 grid items-center gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,756px)] lg:py-7 lg:pl-[34px] lg:pr-[30px]">
            <h3 className="text-[clamp(19px,0.5vw_+_15px,22px)] font-medium text-[#111]">{platforms.title}</h3>
            <div
              className="grid overflow-hidden rounded-lg bg-white"
              style={{ gridTemplateColumns: `repeat(${platforms.logos.length}, minmax(0, 1fr))` }}
            >
              {platforms.logos.map((key, i) => {
                const logo = platformLogos[key];
                return (
                  <figure key={key} className={`grid h-16 place-items-center px-2 py-2 sm:h-20 sm:px-4 lg:h-[94px] ${i > 0 ? "border-l border-[#e3e8f0]" : ""}`}>
                    <img src={logo.src} alt={logo.alt} loading="lazy" className={`h-auto w-auto max-w-full ${logo.className}`} />
                  </figure>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
