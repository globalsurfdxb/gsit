"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";  
import RelatedServiceCard from "./RelatedServiceCard"; 
interface sectionSixData {
  tag: string;
    heading: string;
    highlightLast: number;
    subhead: string;
    relatedServicesData: {
        icon: string;
        title: string;
        href: string;
        featured: boolean;
    }[];
}
 
 interface xtsProps {
  data: sectionSixData;  
    variant: "default" | "defaultBorder" | "subtitle" |"subtitleBorder"; 
  subtitleClass?:string;
  desktopGrid?: boolean; // optional: on desktop (lg+) show every card in a 4-column grid instead of the slider; phones and tablets keep the slider
} 
export default function RelatedServices({ data,subtitleClass,variant,desktopGrid = false}: xtsProps) {  
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [snapIndex, setSnapIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const handleSlideChange = (swiper: SwiperType) => {
    setSnapIndex(swiper.snapIndex);
    setSlideCount(swiper.snapGrid.length);
    setActiveIndex(swiper.realIndex); // sync active card with current slide
  };

  return (
    <section className="py-82 bg-white rounded-2xl overflow-hidden">
      <div className="container">
        <SectionHeader data={data}  subtitleClass={subtitleClass}variant={variant} />

        <div className="mt-4 lg:mt-52">
          {desktopGrid && (
            <div className="hidden lg:grid grid-cols-3 2xl:grid-cols-4 gap-6">
              {data.relatedServicesData.map((item, i) => (
                <div
                  key={i}
                  className="flex"
                  onMouseLeave={() => {
                    setActiveIndex((current) => (current === i ? null : current));
                  }}
                >
                  <RelatedServiceCard
                    icon={item.icon}
                    title={item.title}
                    href={item.href}
                    active={activeIndex === i}
                    onHover={() => {
                      setActiveIndex(i);
                    }}
                  />
                </div>
              ))}
            </div>
          )}
          <Swiper
            className={desktopGrid ? "lg:!hidden" : undefined}
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setSlideCount(swiper.snapGrid.length);
            }}
            onSlideChange={handleSlideChange}
            spaceBetween={16}
            slidesPerView={1.285}
            breakpoints={{
              768: { slidesPerView: 2.5, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
            style={{ alignItems: "stretch"}}
          >
            {data.relatedServicesData.map((item, i) => (
              <SwiperSlide
                key={i}
                style={{ height: "auto", display: "flex" }}
                onMouseLeave={() => {
                  setActiveIndex((current) => (current === i ? null : current));
                }}
              >
                <RelatedServiceCard
                  icon={item.icon}
                  title={item.title}
                  href={item.href}
                  active={activeIndex === i}
                  onHover={() => {
                    setActiveIndex(i);
                  }}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex items-center gap-[2px] mt-4 lg:hidden">
            {Array.from({ length: slideCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => swiperRef.current?.slideTo(i)}
                className={`h-[3px] transition-all duration-300 ${
                  snapIndex === i ? "w-[35px] bg-primary" : "w-[8px] bg-[#F6F4F2]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}