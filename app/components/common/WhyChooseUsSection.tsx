"use client";

import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import { Linked } from "@/app/components/common/TextLinks";

export interface PointItem {
  title: string;
  description: string;
  link?:string
  links?: { text: string; href?: string }[]; // phrases in the description that link to another page (not used when the whole card is a link)
}

export interface dataitem {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  points: PointItem[];
}

interface WhyChooseUsProps {
  data: dataitem;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  linkClassName?: string; // style of the description links (default: Linked's underlined link)
}

export default function WhyChooseUsSection({
  data,
  variant,
  subtitleClass,
  linkClassName,
}: WhyChooseUsProps) {
  return (
    <section className="bg-white rounded-2xl py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7.5 xl:gap-7.5 mt-4 md:mt-52">
          {data.points.map((point, i) => {
            const Wrapper = point.link ? Link : "div";
            const wrapperProps = point.link ? { href: point.link } : {};

            return (
              <Wrapper key={i} {...(wrapperProps as any)} className="py-4 md:py-6">
                <span className="block w-8 h-[2px] bg-primary" />

                <div className="flex   justify-between">
                  <h3 className="mt-1 md:mt-4 md:mt-6  text-primary text-24 font-medium tracking-[-3%]">
                  {point.title}
                </h3>
                {point.link&&(
                   <div className={` cursor-pointer min-w-10.5 h-10.5 border border-[#EBF2FD] bg-[#F5F9FC] rounded-[4.5px]   flex items-center justify-center`}
                       >
                         <LucideIcon
                                                         name="ArrowRight"
                                                         strokeWidth={1}
                                                         className="w-6 h-6 2xl:w-6 2xl:h-6 text-primary transition-colors duration-500"
                                                       />

                      </div>
                )}
                </div>
                <p className="mt-1 md:mt-4 md:mt-6 text-textgray text-18 ">
                  {point.links && !point.link ? (
                    <Linked
                      value={{ text: point.description, links: point.links }}
                      {...(linkClassName ? { className: linkClassName } : {})}
                    />
                  ) : (
                    point.description
                  )}
                </p>

              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}