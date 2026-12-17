import type { ReactNode } from "react";
import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head, Img } from "./types";

interface Props {
  id?: string;
  head: Head;
  image: Img;
  paragraphs: string[];
  note?: string;
  // "split": heading with its subhead on the right over a rule, then the photo card beside the paragraphs
  layout?: "split";
  art?: ReactNode; // split layout: inline illustration (e.g. an SVG diagram) in the card instead of the photo
}

// "What we do": heading over a wide photo on the left, paragraphs and a scope note on the right
export default function Intro({ id, head, image, paragraphs, note, layout, art }: Props) {
  if (layout === "split") {
    return (
      <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
        <div className="container">
          <SectionHeader data={head} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
          <div className="mt-6 grid gap-6 lg:mt-52 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
            {art ? (
              <figure role="img" aria-label={image.alt} className="m-0 grid min-h-[320px] place-items-center rounded-2xl bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] p-6">
                {art}
              </figure>
            ) : (
              <figure className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#f2f2f9] shadow-[0_20px_40px_-24px_rgba(17,74,159,.25)]">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </figure>
            )}
            <div className="flex flex-col gap-5">
              {paragraphs.map((p) => (
                <p key={p} className="text-[16px] leading-[1.625] text-paragraph xl:text-[18px] xl:leading-[1.6]">
                  {p}
                </p>
              ))}
              {note && <p className="border-l-2 border-primary pl-4 text-[16px] leading-[1.625] text-primary xl:text-[18px] xl:leading-[1.6]">{note}</p>}
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-stretch lg:gap-14">
        <div className="flex flex-col">
          <SectionHeader data={head} variant="default" />
          <figure className="relative mt-6 min-h-[240px] flex-1 overflow-hidden rounded-2xl bg-[#f2f2f9] lg:mt-10 lg:min-h-[260px]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </figure>
        </div>
        <div className="flex flex-col gap-5 lg:justify-between lg:pt-[42px]">
          {paragraphs.map((p) => (
            <p key={p} className="text-[16px] leading-[1.625] text-paragraph xl:text-[18px] xl:leading-[1.6]">
              {p}
            </p>
          ))}
          {note && <p className="border-l-2 border-primary pl-4 text-[16px] leading-[1.625] text-primary xl:text-[18px] xl:leading-[1.6]">{note}</p>}
        </div>
      </div>
    </section>
  );
}
