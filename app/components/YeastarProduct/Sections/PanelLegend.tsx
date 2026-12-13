/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface PanelImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string; // small label under the diagram, e.g. "With EX08 board"
}

export interface Panel {
  title: string; // e.g. "Front panel"
  // Numbered diagram; legend numbers follow the list order
  image?: string;
  alt?: string;
  width?: number;
  height?: number;
  images?: PanelImage[]; // several diagrams for one panel (e.g. one per expansion board), used instead of image
  plain?: boolean; // diagram has text labels, not numbers: legend uses dots and the image keeps its natural width
  items: { label: string; text: string }[];
}

export interface PanelLegendData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  panels: Panel[];
}

interface Props {
  data: PanelLegendData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Numbered front and rear panel diagrams, each with its own legend
export default function PanelLegend({ data, variant, subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-3">
          {data.panels.map((p) => (
            <figure key={p.title} className="rounded-2xl border border-[#efefef] bg-[#f6fbff] p-[clamp(16px,2.4vw,32px)]">
              <figcaption className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111] lg:text-[24px]">
                {p.title}
              </figcaption>
              <div className="mt-5 grid gap-5 overflow-hidden rounded-xl border border-[#e3e8f0] bg-white p-3 sm:p-5">
                {(p.images ?? (p.image ? [{ src: p.image, alt: p.alt ?? "", width: p.width ?? 1400, height: p.height ?? 400 }] : [])).map(
                  (img: PanelImage) => (
                    <div key={img.src} className="grid justify-items-center gap-2">
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        loading="lazy"
                        className="h-auto w-full"
                        style={p.plain ? { maxWidth: img.width } : undefined}
                      />
                      {img.caption && (
                        <span className="text-[12px] uppercase tracking-[0.06em] text-paragraph">{img.caption}</span>
                      )}
                    </div>
                  ),
                )}
              </div>
              <ol
                className={`mt-5 grid gap-2.5 min-[600
                  px]:grid-cols-2 ${p.items.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
              >
                {p.items.map((item, i) => (
                  <li key={item.label} className="flex items-start gap-3 rounded-xl border border-[#e3e8f0] bg-white px-3.5 py-3">
                    {p.plain ? (
                      <span className="mt-2 size-2 flex-none rounded-full bg-primary" aria-hidden="true" />
                    ) : (
                      <span className="grid size-7 flex-none place-items-center rounded-full bg-primary text-[13px] font-medium text-white">
                        {i + 1}
                      </span>
                    )}
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <b className="text-16 font-medium text-[#111]">{item.label}</b>
                      <span className="text-[14px] leading-[1.45] text-paragraph">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
