"use client";

import Card from "./Card";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface CardItem {
  id?: string;
  title?: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  /** Optional alt text for the image; falls back to titleLine1 */
  alt?: string;
  /** Lucide icon shown in place of the photo when `image` is empty */
  icon?: string;
  /** Fit the whole photo (product shots on a plain background) instead of cropping */
  contain?: boolean;
  highlighted?: boolean;
  url?: string;
  href?: string;
}

export interface CtaItem {
  title: string;
  description: string;
  buttonText: string;
  href?: string;
}

export interface UsecaseData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  description?: string;
  cardsitem: CardItem[];
  cta?: CtaItem;
}

interface UsecaseSectionProps {
  data: UsecaseData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  border?: boolean;
  gridcount?: "2" | "3" | "4" | "5" | "6";
  id?: string; // optional section anchor for same-page links, e.g. #iptv-solutions (default none)
}

export default function GridCard({
  data,
  border = true,
  subtitleClass,
  variant,
  gridcount = "3",
  id,
}: UsecaseSectionProps) {
  return (
    <section id={id} className={`bg-white rounded-2xl py-82${id ? " scroll-mt-8" : ""}`}>
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        <div className="mt-52">
          <Card data={data.cardsitem} cta={data.cta} gridcount={gridcount} border={border} />
        </div>
      </div>
    </section>
  );
}