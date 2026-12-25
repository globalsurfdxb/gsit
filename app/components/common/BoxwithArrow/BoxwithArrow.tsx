"use client" 
import { Fragment, useState } from "react";
import ServiceCard from "./ServiceCard"; 

export interface ButtonItem {
  icon: string;
  title: string;
  description: string;
  featured: boolean;
  href?: string; // optional: a card without one is a plain box, no link
  group?: string; // optional group heading shown before the first card of each group
}

export interface FeatureItem {
  tag: string;
  heading: string;
  highlightLast: number;
  description?: string;
  subhead?:string;
   
  servicesData: ButtonItem[];  
}

interface BoxwithArrowProps {
  SectionHeaderData: FeatureItem; 
  redtheme?: boolean;
  arrow?:boolean;
  gridcount?:number;
  bg?: string;
  iconbg?: string;
  titleMargin?:number
  iconLeft?: boolean
  href?: string;
  cardTitleAs?: "h3" | "h4"; // tag of each card title (default h3)
}
export default function BoxwithArrow({ SectionHeaderData, redtheme = false ,arrow ,gridcount=3, bg, iconbg,titleMargin, iconLeft, cardTitleAs}: BoxwithArrowProps) {

  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  return (
     <div className={` grid  grid-cols-1 md:grid-cols-2 xl:grid-cols-${gridcount} ${redtheme ? ' gap-8 2xl:gap-10.5': 'gap-2  '} ${bg ? '    2xl:gap-6': '2xl:gap-y-10.5 2xl:gap-x-6'}   pt-4 lg:pt-52 `}>
      {SectionHeaderData.servicesData.map((service, i, all) => (
        <Fragment key={i}>
        {service.group && service.group !== all[i - 1]?.group && (
          <h3 className={`col-span-full text-24 font-medium text-black`}>
            {service.group}
          </h3>
        )}
        <ServiceCard
          {...service}
          featured={hoveredIndex === i}
          onHover={() => setHoveredIndex(i)}
          onLeave={() => setHoveredIndex(0)}
          redtheme={redtheme}
          arrow={arrow}
          gridcount={gridcount}
          bg={bg}
          iconbg={iconbg}
          titleMargin={titleMargin}
          iconLeft={iconLeft}
          titleAs={cardTitleAs}
          href={service.href}
        />
        </Fragment>
      ))}
    </div>
     
  );
}