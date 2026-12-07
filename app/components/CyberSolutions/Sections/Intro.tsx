import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head, Img } from "../types";

interface Props {
  id?: string;
  head: Head;
  image: Img;
  paragraphs: string[];
  note: string;
}

// "What we do": heading over a wide photo on the left, paragraphs and a scope note on the right
export default function Intro({ id, head, image, paragraphs, note }: Props) {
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
          <p className="border-l-2 border-primary pl-4 text-[16px] leading-[1.625] text-primary xl:text-[18px] xl:leading-[1.6]">{note}</p>
        </div>
      </div>
    </section>
  );
}
