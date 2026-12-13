"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface TeamData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  slides: { src: string; alt: string }[];
  stats: { value: string; desc: string }[];
}

interface OurTeamProps {
  data: TeamData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
}

export default function OurTeam({ data, variant = "default" }: OurTeamProps) {
  const [main, setMain] = useState<SwiperClass | null>(null);
  const [thumbs, setThumbs] = useState<SwiperClass | null>(null);

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader
          data={data}
          variant={variant}
          subtitleClass="lg:max-w-[440px] xl:max-w-[640px] lg:-translate-y-6.5 3xl:whitespace-pre-line"
        />

        {/* Main slider */}
        <Swiper
          modules={[Thumbs]}
          onSwiper={setMain}
          thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
          spaceBetween={16}
          grabCursor
          className="!mt-8 lg:!mt-52 3xl:!mt-[77px] rounded-2xl"
        >
          {data.slides.map((slide, i) => (
            <SwiperSlide key={slide.src}>
              <div className="relative aspect-video md:aspect-[1619/638] overflow-hidden rounded-2xl">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbnails */}
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbs}
          watchSlidesProgress
          slidesPerView={2.3}
          spaceBetween={10}
          breakpoints={{
            640: { slidesPerView: 2.6, spaceBetween: 16 },
            1024: { slidesPerView: 3.3, spaceBetween: 18 },
            1715: { slidesPerView: 3.31, spaceBetween: 24 },
          }}
          className="!mt-3 md:!mt-6 lg:!mt-52"
        >
          {data.slides.map((slide, i) => (
            <SwiperSlide key={slide.src}>
              <button
                type="button"
                onClick={() => main?.slideTo(i)}
                aria-label={`Show photo: ${slide.alt}`}
                className="relative block w-full aspect-[472/304] cursor-pointer overflow-hidden rounded-lg md:rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 480px, 45vw"
                  className="object-cover"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-10 lg:mt-[62px] grid grid-cols-2 gap-x-6 gap-y-8 lg:flex lg:justify-between lg:px-6">
          {data.stats.map((stat) => (
            <div key={stat.value} className="lg:w-[264px]">
              <p className="text-[32px] lg:text-[40px] 3xl:text-[48px] font-bold leading-[1.29176] text-primary">
                {stat.value}
              </p>
              <p className="text-16 mt-4   max-w-[240px] !leading-[26px] text-paragraphlte">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}