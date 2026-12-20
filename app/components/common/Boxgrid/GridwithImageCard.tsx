"use client";

// import Graybox from "./Graybox";
import Grayboxtwo from "./Grayboxtwo"; // was missing
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface itemtype {
  type: string;
  image?: string;
  alt?: string; // optional alt text for the image; falls back to the title
  icon?: string;
  label?: string;
  title: string;
  description?: string;
  href?: string;
}

export interface ITArchitectureData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: itemtype[];
}

interface ITArchitectureOverviewProps {
  data: ITArchitectureData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  cardType?: string; 
  bgColor?:string;
  // Opt-in: `sizes` that match the grid (full width below 640px), so phones load a sharp image. Off keeps the old hint.
  sharpImage?: boolean;
}

export default function ITArchitectureOverview({
  data,
  subtitleClass,
  variant,
  cardType,
  bgColor,
  sharpImage = false
}: ITArchitectureOverviewProps) {
  return (
    <section className="bg-white rounded-2xl py-82">
      <div className="container">
        <SectionHeader
          data={{
            tag: data.tag,
            heading: data.heading,
            highlightLast: data.highlightLast,
            subhead: data.subhead,
          }}
          variant={variant}
          subtitleClass={subtitleClass}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-7.5 mt-52">
          {data.items.map((item, i) => (
            <OverviewCell key={i} item={item} cardType={cardType} bgColor={bgColor} sharpImage={sharpImage} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OverviewCell({
  item,
  cardType,
  bgColor,
  sharpImage
}: {
  item: itemtype;
  cardType?: string;
  bgColor?:string;
  sharpImage?: boolean;
}) {
  if (item.image) {
    return (
      <div className="relative rounded-2xl overflow-hidden aspect-4/4 xl:aspect-5.4/4 md:aspect-auto sm:h-full md:min-h-[280px] xl:min-h-[353px]">
        <Image
          src={item.image}
          alt={item.alt || item.title || "Office overview"}
          fill
          sizes={sharpImage ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 320px) 50vw, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  if (item.type === "cta") {
    return (
      <Link
        href={item.href || "#"}
        className="relative rounded-2xl p-4 md:p-6 bg-[linear-gradient(143.49deg,#1A2E6E_3.29%,#4578FF_94.24%)] flex flex-col justify-between min-h-[280px] lg:min-h-[300px]"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-20 md:text-22 font-medium text-white tracking-[-2%] whitespace-pre-line">
            {item.title}
          </h3>
          <span className="shrink-0 w-10 h-10 rounded-lg bg-white flex items-center justify-center text-primary">
            <ArrowRight strokeWidth={1.5} className="w-5 h-5 -rotate-45" />
          </span>
        </div>

        {item.description && (
          <p className="text-18 text-white mt-auto pt-8">{item.description}</p>
        )}
      </Link>
    );
  }
//  return cardType === "two" ? (
//     <Grayboxtwo item={item} />
//   ) : (
//     <Graybox item={item} />
//   );
  return (
    <Grayboxtwo item={item}  bgColor={bgColor}/>
  );
}