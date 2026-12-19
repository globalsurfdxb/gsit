"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import type { RelatedServicesSectionData } from "../types";

function ServiceCard({
  category,
  title,
  description,
  href,
}: {
  category: string;
  title: string;
  description: string;
  /** Optional page link (4th tuple item); falls back to the structured cabling page. */
  href?: string;
}) {
  return (
    <Link
      href={href || "/structured-cabling-company"}
      className="group flex min-h-[269px] w-full min-w-0 flex-col justify-between rounded-2xl border border-[#D3D3D3] bg-white p-6 text-primary hover:shadow-[0_3px_10px_rgba(0,0,0,0.07)] transition-[background-color,border-color,box-shadow] duration-300 hover:border-[#114A9F] hover:bg-[linear-gradient(145deg,#1A2E6E_0%,#1A3FA0_100%)] hover:text-white hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] active:border-[#114A9F] active:bg-[linear-gradient(145deg,#1A2E6E_0%,#1A3FA0_100%)] active:text-white active:shadow-[0_6px_16px_rgba(0,0,0,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span
        aria-hidden="true"
        className="grid size-[58px] shrink-0 self-end place-items-center rounded-lg bg-primary text-white transition-colors duration-300 group-hover:bg-white group-hover:text-primary group-active:bg-white group-active:text-primary"
      >
        <ArrowUpRight
          className="size-8 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-active:translate-x-1 group-active:-translate-y-1 motion-reduce:transition-none"
          strokeWidth={1}
        />
      </span>

      <div className="mt-8 flex flex-col">
        <p
          className="m-0 text-[18px] font-medium leading-8 tracking-[-0.03em] text-primary transition-colors duration-300 group-hover:text-white group-active:text-white"
        >
          {category}
        </p>
        <h3
          className="m-0 text-[24px] font-medium leading-9 tracking-[-0.03em] text-primary transition-colors duration-300 group-hover:text-white group-active:text-white"
        >
          {title}
        </h3>
        <p
          className="mt-4 mb-0 text-[18px] leading-[26px] text-[#A9A9A9] transition-colors duration-300 group-hover:text-[#8CA1C0] group-active:text-[#8CA1C0]"
        >
          {description}
        </p>
      </div>
    </Link>
  );
}

export default function RelatedServices({
  data,
  loop = true,
}: {
  data: RelatedServicesSectionData;
  loop?: boolean;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="overflow-hidden rounded-2xl bg-white py-82">
      <div className="container">
        <div className="border-b border-[#D3D3D3] pb-6">
          <SectionTag text={data.header.tag} />
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 lg:w-[57%]">
              <HeadingTag
                as="h2"
                text={data.header.heading}
                highlightLast={data.header.highlightLast}
              />
            </div>
            <p className="m-0 text-[18px] leading-[1.4] text-[#525252] lg:w-[42%] lg:text-right">
              {data.intro.beforeLink}{" "}
              <a
                href={data.intro.linkHref}
                target="_blank"
                rel="noreferrer"
                className="font-bold underline underline-offset-2"
              >
                {data.intro.linkText}
              </a>
              {data.intro.afterLink}
            </p>
          </div>
        </div>

        <div className="mt-[52px] 2xl:hidden">
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3600,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={loop}
            slidesPerView={1.12}
            spaceBetween={16}
            breakpoints={{
              600: { slidesPerView: 1.65, spaceBetween: 20 },
              768: { slidesPerView: 2.1, spaceBetween: 24 },
              1024: { slidesPerView: 2.5, spaceBetween: 24 },
              1280: { slidesPerView: 3.1, spaceBetween: 30 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveIndex(swiper.realIndex);
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="!overflow-visible"
          >
            {data.services.map(([category, title, description, href]) => (
              <SwiperSlide key={title} className="!flex !h-auto">
                <ServiceCard
                  category={category}
                  title={title}
                  description={description}
                  href={href}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-6 flex items-center gap-[2px] 2xl:hidden" aria-label="Related service slides">
            {data.services.map(([category], index) => (
              <button
                key={category}
                type="button"
                aria-label={`Show ${category} service`}
                aria-current={activeIndex === index}
                onClick={() => swiperRef.current?.slideToLoop(index)}
                className={`h-[3px] transition-all duration-300 ${
                  activeIndex === index ? "w-[35px] bg-primary" : "w-2 bg-[#D3D3D3]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-52 hidden grid-cols-4 gap-[30px] 2xl:grid">
          {data.services.map(([category, title, description, href]) => (
            <ServiceCard
              key={title}
              category={category}
              title={title}
              description={description}
              href={href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
