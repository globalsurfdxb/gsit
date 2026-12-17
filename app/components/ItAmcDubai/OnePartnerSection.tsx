import React from "react";
import { CircleCheck } from "lucide-react";
import SectionHeader from "../common/Heading/SectionHeader";
import Image from "next/image";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface PartnerCard {
  id: string;
  logo?: string; // brand logo (IT AMC page)
  alt?: string;
  icon?: string; // or a line icon: Lucide name or raw SVG markup; gives a compact card
  href?: string;
  title: string;
  description: string;
  gradient: string;
}

interface OnePartnerSectionProps {
  header: {
    tag?: string;
    heading: string;
    highlightLast?: number;
    subhead?: string;
  };
  cards: PartnerCard[];
  columns?: 3 | 4; // cards per row on desktop
  cardHeading?: "h3" | "h4"; // heading level of the card titles (default h4)
  resultBox?: {
    tag: string;
    title: string;
    description: string;
    badges: string[];
  };
}

export const OnePartnerSection: React.FC<OnePartnerSectionProps> = ({
  header,
  cards,
  columns = 4,
  cardHeading: CardHeading = "h4",
  resultBox,
}) => {
  return (
    <section className="w-full   bg-white">
      <div className="">
        {/* Section Header */}
        <div className="mb-10 md:mb-14">
          <SectionHeader
            data={{
              tag: header.tag || "",
              heading: header.heading,
              highlightLast: header.highlightLast as number,
              subhead: header.subhead,
            }}
            variant="subtitle"
            subtitleClass="w-full lg:!mt-4  "
            // subtitleTextClass="text-18 text-paragraph"
            className="pt-0 xl:pt-0"
          />
        </div>

        {/* 4 Cards Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-4 md:gap-6 ${resultBox ? "mb-6" : ""}`}>
          {cards.map((card) => (
            <div
              key={card.id}
              className={`relative rounded-[16px] flex p-5 md:p-6 ${card.icon ? "items-start" : "items-end h-[250px] md:h-[382px] last:mb-2"}`}
              style={{ background: card.gradient }}
            >
              {/* Top/Middle Content */}
              <div className="w-full ">
                {card.icon ? (
                  <LucideIcon name={card.icon} strokeWidth={1.5} className="size-7 text-primary md:size-8" />
                ) : (
                  card.logo && (
                    <Image src={card.logo} alt={card.alt ?? ""} width={32} height={32} className="w-auto h-[32px] " />
                  )
                )}
                <div className="flex flex-col gap-4 mt-4 lg:mt-6">
                  <CardHeading className="text-18 font-semibold text-primary">
                    {card.title}
                  </CardHeading>
                  <p className="text-[16px]  text-paragraph  leading-[1.4]">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Result Footer Banner */}
        {resultBox && (
        <div className="w-full bg-primary rounded-[16px] p-4 lg:p-6  text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg">
          {/* Left Text Info */}
          <div>
            <span className="text-18 font-medium tracking-[-3%] !leading-[1.777] block ">
              {resultBox.tag}
            </span>
            <h3 className="text-24 font-medium leading-normal">
              {resultBox.title}
            </h3>
            <p className="text-16 !leading-[1.4]">{resultBox.description}</p>
          </div>

          {/* Right Badges */}
          <div className="flex flex-wrap items-center gap-4">
            {resultBox.badges.map((badge, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/25 text-xs md:text-sm font-medium text-white backdrop-blur-sm"
              >
                <CircleCheck className="font-normal w-4 h-4 lg:h-6 lg:w-6 text-white flex-shrink-0" />
                <span className="text-18 leading-[1.444] font-normal">{badge}</span>
              </div>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};

export default OnePartnerSection;
