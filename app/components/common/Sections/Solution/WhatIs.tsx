import Image from "next/image";
import Diagram from "./Diagram";

interface Props {
  lead?: { strong?: string; text?: string }; // bold opening line; left out when there is no strong text
  paragraphs: string[];
  facts?: { label: string; text: string }[];
  diagram?: "ngfw" | "cloud";
  diagramScroll?: boolean; // optional (default off): below 1024px the column never grows past the screen, so the diagram scrolls sideways inside its card (slim bar, DiagramScroller)
  image?: { src: string; alt: string; width: number; height: number; caption?: string }; // photo beside the text, framed like the diagram (used when there is no diagram)
  // Opt-in desktop split: "55-45" gives the text 55% and the photo 45%, with the photo filling the text's height
  split?: "55-45";
}

// Definition: a bold lead and paragraphs, label / value facts, and a network diagram beside them
export default function WhatIs({ lead, paragraphs, facts, diagram, diagramScroll = false, image, split }: Props) {
  const wide = split === "55-45";
  const cols = wide ? "lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] 2xl:items-center" : "lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.1fr)]";
  return (
    <div className={`mt-52 grid items-start gap-4 ${diagram || image ? `${cols} lg:gap-12` : ""} ${diagram && diagramScroll ? "grid-cols-1" : ""}`}>
      <div className="grid content-start gap-4">
        {lead?.strong && (
          <p className="text-[20px] leading-[1.45] tracking-[-0.02em] text-[#111] lg:text-[22px]">
            <strong className="font-medium">{lead.strong}</strong>
            {lead.text && ` ${lead.text}`}
          </p>
        )}
        {paragraphs.map((p) => (
          <p key={p} className="  text-paragraph text-18">
            {p}
          </p>
        ))}
        {facts && (
          <dl className="m-0 mt-2 grid">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 border-t border-[#e3e8f0] py-3.5 lg:py-6 text-16">
                <dt className="text-[#6d6d6d]">{f.label}</dt>
                <dd className="m-0 text-[#111]">{f.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {diagram ? (
        <Diagram name={diagram} />
      ) : (
        image && (
          <figure className={`m-0 min-w-0 rounded-2xl border border-[#e8ecf4] bg-[#f8f9fd] p-2 lg:p-5 ${wide ? "lg:flex lg:flex-col lg:self-stretch" : ""}`}>
            {image.caption && (
              <figcaption className="mb-3 text-16">
                <b className="font-medium text-primary">{image.caption}</b>
              </figcaption>
            )}
            {wide ? (
              // Photo fills the frame on desktop, so the text alone sets the row height
              <div className="relative lg:min-h-0 lg:flex-1 2xl:min-h-[400px]">
                <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[2/1] w-full rounded-xl object-cover object-center lg:absolute lg:inset-0 lg:aspect-auto lg:h-full" />
              </div>
            ) : (
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[2/1] w-full rounded-xl object-cover object-center" />
            )}
          </figure>
        )
      )}
    </div>
  );
}
