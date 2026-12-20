"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import CustomButton from "@/app/components/common/CustomButton";
import LucideIcon from "@/app/components/common/LucideIcon";
import type { CardItem, CtaItem } from "./GridCard";

interface CardProps {
  data: CardItem[];
  cta?: CtaItem;
  border?: boolean;
  gridcount?: "2" | "3" | "4" | "5" | "6";
}

// Full literal class strings so Tailwind's scanner can pick them up at build time
const gridColsMap: Record<string, string> = {
  "2": "2xl:grid-cols-2",
  "3": "2xl:grid-cols-3",
  "4": "2xl:grid-cols-4",
  "5": "2xl:grid-cols-5",
  "6": "2xl:grid-cols-6",
};

export default function Card({ data, cta, gridcount = "3", border = true }: CardProps) {
  const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const equalizeRows = useCallback(() => {
    const width = window.innerWidth;
    let columns = 1;
    if (width >= 1024) columns = Number(gridcount) || 3;
    else if (width >= 640) columns = 2;

    descRefs.current.forEach((el) => {
      if (el) el.style.minHeight = "0px";
    });

    for (let i = 0; i < descRefs.current.length; i += columns) {
      const rowEls = descRefs.current.slice(i, i + columns).filter(Boolean) as HTMLParagraphElement[];
      if (!rowEls.length) continue;
      const maxHeight = Math.max(...rowEls.map((el) => el.scrollHeight));
      rowEls.forEach((el) => {
        el.style.minHeight = `${maxHeight}px`;
      });
    }
  }, [gridcount]);

  useEffect(() => {
    equalizeRows();
    window.addEventListener("resize", equalizeRows);
    const timeout = setTimeout(equalizeRows, 100);

    return () => {
      window.removeEventListener("resize", equalizeRows);
      clearTimeout(timeout);
    };
  }, [equalizeRows, data]);

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
        gridColsMap[gridcount] || gridColsMap["4"]
      } gap-6 lg:gap-7.5 2xl:gap-y-10 3xl:gap-y-52`}
    >
      {data.map((item, index) => {
        // Cards without a url are plain blocks: no link, no arrow and no hover effects
        const linked = !!item.url;
        const body = (
          <div className="flex flex-col justify-between h-full">
            <div>
              <div
                className={`relative w-full aspect-[4/3] overflow-hidden mb-6 max-h-[278px] ${
                  !item.image ? "grid place-items-center bg-[#EEF2F8]" : item.contain ? "bg-[#ECECEC]" : ""
                }`}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.alt || item.titleLine1}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={`${item.contain ? "object-contain px-2" : "object-cover"} transition-transform duration-300 group-hover:scale-105`}
                  />
                ) : (
                  <span className="grid size-18 place-items-center rounded-2xl bg-white text-primary shadow-[0_6px_20px_rgba(17,74,159,0.08)]">
                    <LucideIcon name={item.icon ?? "Image"} className="size-9" strokeWidth={1} />
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between gap-3 2xl:gap-1 3xl:gap-3   pb-2 md:pb-4  group-hover:border-primary">
                <h3 className="text-24 font-medium 3xl:!leading-[1.3334] tracking-[-3%] text-paragraph group-hover:text-primary">
                  <span className="block">{item.titleLine1}</span>
                  {item.titleLine2 && <span className="block">{item.titleLine2}</span>}
                </h3>

                {linked && (
                  <span className="shrink-0 w-10.5 h-10.5 border border-[#EBF2FD] rounded-lg flex items-center justify-center transition-colors text-primary group-hover:text-white bg-[#F5F9FC] group-hover:bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)]">
                    <ArrowRight
                      strokeWidth={1}
                      className="w-6 h-6 group-hover:-rotate-45 transition-transform duration-300"
                    />
                  </span>
                )}
              </div>
            </div>
            <div>
              {border && (
                <hr className="mb-2 md:mb-4 border-[#D3D3D3] group-hover:border-primary transition-all duration-300" />
              )}

              <p
                ref={(el) => {
                  descRefs.current[index] = el;
                }}
                className="text-18 text-paragraph/50 group-hover:text-paragraph transition-color duration-300"
              >
                {item.description}
              </p>
            </div>
          </div>
        );

        return linked ? (
          <Link key={item.id ?? index} href={item.url!} className="group flex flex-col">
            {body}
          </Link>
        ) : (
          <div key={item.id ?? index} className="flex flex-col">
            {body}
          </div>
        );
      })}

      {cta && (
        <div className="bg-[#F5F9FC] rounded-2xl p-6 flex flex-col">
          <h3 className="text-primary text-24 font-medium tracking-[-3%] leading-[1.3]">
            {cta.title}
          </h3>
          <p className="mt-3 text-paragraph text-18 ">
            {cta.description}
          </p>

          <div className="flex-1" />

          
          <CustomButton 
                              text={cta.buttonText}
                              icon='/assets/images/icons/fullarrow.svg' 
                              dark={true}
                              href={cta.href} 
                               
                            />
        </div>
      )}
    </div>
  );
}