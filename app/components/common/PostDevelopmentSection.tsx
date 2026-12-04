"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import IconBox from "@/app/components/common/IconBox";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface FeatureItem {
  icon?: string;
  title: string;
  subtitle?: string; // optional grey line under the title (the title then shows in dark grey), e.g. CCTV solutions page
  description: string;
}

export interface dataitem {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  image: string;
  imageAlt: string;
  // Optional framed image card with a label and chip above a fully visible (contained) image, e.g. a floor plan
  imageCard?: { label: string; chip?: string };
  /** Used by imagePosition="center" (image between two columns) */
  leftItems?: FeatureItem[];
  rightItems?: FeatureItem[];
  /** Used by imagePosition="left" | "right" (2-col grid beside the image).
   *  Falls back to [...leftItems, ...rightItems] if not provided. */
  items?: FeatureItem[];
}

export type ImagePosition = "center" | "left" | "right";

interface SixFeaturesGridProps {
  data: dataitem;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  imagePosition?: ImagePosition;
  children?: ReactNode; // extra content under the grid, e.g. a related-services band
}

function FeatureCard({
  item,
  alignBottom = false,
}: {
  item: FeatureItem;
  alignBottom?: boolean;
}) {
  // Subtitle cards (CCTV solutions page): soft blue card, title + grey subtitle at the top,
  // description pinned to the bottom
  if (item.subtitle)
    return (
      <div className="flex h-full min-h-[220px] flex-col justify-between gap-8 rounded-2xl bg-[linear-gradient(135deg,#F2F4FC_0%,#F7F8FD_100%)] p-5 2xl:min-h-[257px] 2xl:p-6">
        <h3 className="text-24 tracking-[-3%] text-[#333] md:whitespace-pre-line">
          {item.title}
          <span className="block text-paragraphlte">{item.subtitle}</span>
        </h3>
        <p className="text-18 text-paragraphlte">{item.description}</p>
      </div>
    );

  return (
    <div className="h-full">
      <div
        className={`bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] rounded-2xl p-6 h-full ${
          alignBottom ? "flex flex-col justify-end" : ""
        }`}
      >
        {item.icon && (
          <div className="mb-6">
            <IconBox
              icon={
                <LucideIcon
                  name={item.icon}
                  strokeWidth={1}
                  className="text-primary w-[24px] h-[24px] 2xl:w-[32px] 2xl:h-[32px]"
                />
              }
              bgClass="bg-[#EEF5FF] rounded-[8px]"
            />
          </div>
        )}

        <h3 className="text-primary text-24 font-medium tracking-[-3%] md:whitespace-pre-line">
          {item.title}
        </h3>
        <p className="mt-4 text-paragraphlte text-18">{item.description}</p>
      </div>
    </div>
  );
}

function FeatureImage({
  src,
  alt,
  className = "",
  card,
}: {
  src: string;
  alt: string;
  className?: string;
  card?: dataitem["imageCard"];
}) {
  if (card)
    return (
      <figure className={`flex flex-col gap-3 rounded-2xl border border-[#D3D3D3] bg-white p-3 lg:min-h-full 2xl:gap-4 2xl:p-4 ${className}`}>
        <figcaption className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-18 text-primary">{card.label}</span>
          {card.chip && <span className="rounded-full bg-[#DCE8FB] px-2 py-1 text-18 !leading-[1.2] text-primary">{card.chip}</span>}
        </figcaption>
        <div className="relative aspect-[1.52] w-full flex-1 overflow-hidden bg-[#EEF1F7]">
          <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-contain p-3" />
        </div>
      </figure>
    );
  return (
    <div
      className={`relative rounded-[32px] overflow-hidden min-h-[300px] lg:min-h-full ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}

export default function SixFeaturesGrid({
  data,
  variant,
  subtitleClass,
  imagePosition = "center",
  children,
}: SixFeaturesGridProps) {
  const leftItems = data.leftItems ?? [];
  const rightItems = data.rightItems ?? [];
  const gridItems = data.items ?? [...leftItems, ...rightItems];

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader
          data={data}
          variant={variant}
          subtitleClass={subtitleClass}
        />

        {/* The framed image card (floor plan) takes a wider first column */}
        <div className={`grid grid-cols-1 gap-6 mt-52 ${data.imageCard ? "lg:grid-cols-[1.72fr_1fr_1fr] 2xl:gap-x-7.5" : "lg:grid-cols-3"}`}>
          {imagePosition === "center" ? (
            <>
              <div className="flex flex-col gap-6">
                {leftItems.map((item, i) => (
                  <FeatureCard key={i} item={item} />
                ))}
              </div>

              <FeatureImage src={data.image} alt={data.imageAlt} card={data.imageCard} />

              <div className="flex flex-col gap-6">
                {rightItems.map((item, i) => (
                  <FeatureCard key={i} item={item} />
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Image: always first on mobile; on desktop moves right if needed */}
              <FeatureImage
                src={data.image}
                alt={data.imageAlt}
                card={data.imageCard}
                className={imagePosition === "right" ? "lg:order-2" : "lg:order-1"}
              />

              {/* 2x2 cards grid spanning the remaining two columns */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-2 lg:auto-rows-fr ${
                  imagePosition === "right" ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {gridItems.map((item, i) => (
                  <FeatureCard key={i} item={item} alignBottom />
                ))}
              </div>
            </>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}