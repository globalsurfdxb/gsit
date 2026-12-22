"use client";

import IconBox from "@/app/components/common/IconBox";
import LucideIcon from "@/app/components/common/LucideIcon";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface itemtype {
  type: string;
  image?: string;
  icon?: string;
  label?: string; // eyebrow text, e.g. "Small Offices Sharing Local Files"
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

// linkCard (opt-in): a card with an href becomes a link, with a hover shadow and an arrow top right
export default function Grayboxtwo({ item ,bgColor="bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)]", linkCard = false}: { item: itemtype ,bgColor?:string; linkCard?: boolean}) {
  const isLink = linkCard && !!item.href;
  const base = `rounded-2xl p-4 md:p-6 ${bgColor} flex flex-col justify-between min-h-[250px] md:min-h-[280px] xl:min-h-[300px]`;

  const content = (
    <>
      {isLink && (
        <span aria-hidden="true" className="absolute top-4 right-4 md:top-6 md:right-6 grid size-10 lg:size-12 place-items-center text-primary">
          {/* On hover the arrow moves out toward its point (up and right) */}
          <ArrowRight strokeWidth={1.5} className="size-6 lg:size-8 -rotate-45 transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:-translate-y-2" />
        </span>
      )}
      <div>
        {item.icon && (
          <IconBox
            icon={
              item.icon ? (
                <LucideIcon
                  name={item.icon}
                  strokeWidth={1}
                  className="w-[24px] h-[24px] 2xl:w-[32px] 2xl:h-[32px] text-primary"
                />
              ) : null
            }
            bgClass="bg-[linear-gradient(180deg,#F1F7FF_0%,#F3F7FC_100%)] rounded-[8px]"
          />
        )}
      </div>

      <div>
        {item.label && (
          <div className="flex items-center gap-2.5 mb-2 xl:mb-4">
            <span className="w-[2px] h-5 xl:h-[32px] bg-primary shrink-0" />
            <span className="text-18 text-paragraph !leading-[1.2] 3xl:!leading-[1.778]">{item.label}</span>
          </div>
        )}

        <h3 className="text-24 font-medium  text-primary tracking-[-3%] whitespace-pre-line">
          {item.title}
        </h3>

        {item.description && (
          <p className="text-18 text-textgray mt-2 xl:mt-4">{item.description}</p>
        )}
      </div>
    </>
  );

  return isLink ? (
    <Link href={item.href as string} className={`${base} group relative transition-shadow duration-300 hover:shadow-[0px_8px_20px_0px_#114A9F14]`}>
      {content}
    </Link>
  ) : (
    <div className={base}>{content}</div>
  );
}
