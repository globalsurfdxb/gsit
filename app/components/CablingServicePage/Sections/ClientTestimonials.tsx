"use client";
import { portfolioData } from "@/app/components/common/data";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import type { TestimonialItem } from "../types";

export interface TestimonialMetric {
  value: string;
  label: string;
}

export interface ClientTestimonialsData {
  header: SectionHeaderData;
  testimonials: readonly TestimonialItem[];
  metrics?: readonly TestimonialMetric[];
  /** Optional: tag for each reviewer's name; "p" keeps names out of the heading outline. Defaults to "h3". */
  nameTag?: "h3" | "p";
}

const DEFAULT_METRICS: TestimonialMetric[] = [
  { value: `${portfolioData.google_score}/5`, label: "Google rating" },
  { value: "98%", label: "Client Retention" },
  { value: "15-minute", label: "critical response under AMC" },
];

function TestimonialArrows({
  onPrevious,
  onNext,
  compact = false,
}: {
  onPrevious: () => void;
  onNext: () => void;
  compact?: boolean;
}) {
  const buttonSize = compact ? "size-12" : "size-[58px]";
  const iconSize = compact ? 24 : 32;

  return (
    <div className="flex shrink-0 items-center gap-4">
      <button
        type="button"
        aria-label="Previous testimonials"
        onClick={onPrevious}
        className={`grid ${buttonSize} place-items-center rounded-2xl bg-[#FAF9F6] text-[#202020] transition-colors hover:bg-[#f1efeb]`}
      >
        <ArrowLeft aria-hidden="true" size={iconSize} strokeWidth={1} />
      </button>
      <button
        type="button"
        aria-label="Next testimonials"
        onClick={onNext}
        className={`grid ${buttonSize} place-items-center rounded-2xl bg-primary text-white transition-colors hover:bg-[#0d3e87]`}
      >
        <ArrowRight aria-hidden="true" size={iconSize} strokeWidth={1} />
      </button>
    </div>
  );
}

/**
 * Shared "Client Reviews" section for the cabling service pages.
 *
 * Renders the header (with slider arrows), rating metrics and the testimonial
 * slider, which are the same on every page. Anything page-specific that sits
 * between the header and the metrics (e.g. a "why choose us" grid) is passed
 * as `children`, so each page can design that part freely.
 */
export default function ClientTestimonials({
  data,
  children,
}: {
  data: ClientTestimonialsData;
  children?: ReactNode;
}) {
  const { testimonials } = data;
  const metrics = data.metrics ?? DEFAULT_METRICS;
  const NameTag = data.nameTag ?? "h3";
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeSnap, setActiveSnap] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [testimonialOffset, setTestimonialOffset] = useState(0);
  const displayedTestimonials = [
    ...testimonials.slice(testimonialOffset),
    ...testimonials.slice(0, testimonialOffset),
  ];

  const syncPagination = (swiper: SwiperType) => {
    setActiveSnap(swiper.snapIndex);
    setSnapCount(swiper.snapGrid.length);
  };

  const moveTestimonials = (direction: number) => {
    if (swiperRef.current && swiperRef.current.snapGrid.length > 1) {
      if (direction < 0) swiperRef.current.slidePrev();
      else swiperRef.current.slideNext();
      return;
    }

    setTestimonialOffset((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container flex flex-col gap-[clamp(48px,4.42vw,82px)]">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:gap-6">
          <div className="min-w-0 flex-1">
            <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          </div>
          <div className="hidden xl:block">
            <TestimonialArrows
              onPrevious={() => moveTestimonials(-1)}
              onNext={() => moveTestimonials(1)}
            />
          </div>
        </div>

        {/* Page-specific content (optional) */}
        {children}

        <div className="flex flex-wrap items-center gap-x-[clamp(32px,4.42vw,82px)] gap-y-6">
          <div className="flex items-center gap-4">
            <FcGoogle aria-hidden="true" size={58} />
            <div className="text-paragraph">
              <p className="text-18-medium leading-[32px]">{metrics[0]?.value}</p>
              <p className="text-[18px] leading-[26px]">{metrics[0]?.label}</p>
            </div>
          </div>
          {metrics.slice(1).map((metric) => (
            <div key={metric.label} className="text-paragraph">
              <p className="text-18-medium leading-[32px]">{metric.value}</p>
              <p className="text-[18px] leading-[26px]">{metric.label}</p>
            </div>
          ))}
        </div>

        <div>
          {snapCount > 1 && (
            <div className="mb-5 flex justify-end xl:hidden">
              <TestimonialArrows
                compact
                onPrevious={() => moveTestimonials(-1)}
                onNext={() => moveTestimonials(1)}
              />
            </div>
          )}

          <Swiper
            key={testimonialOffset}
            rewind
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              syncPagination(swiper);
            }}
            onSlideChange={syncPagination}
            onResize={syncPagination}
            slidesPerView={1}
            spaceBetween={24}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 32 },
              1280: { slidesPerView: 3, spaceBetween: 40 },
            }}
          >
            {displayedTestimonials.map((review) => (
              <SwiperSlide key={review.name} className="!flex !h-auto">
                <article className="flex min-w-0 flex-1 flex-col gap-[33px]">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-[27px]">
                      {review.image ? (
                        <Image
                          src={review.image}
                          width={88}
                          height={88}
                          alt={review.name}
                          className="size-[88px] object-cover"
                        />
                      ) : (
                        <span className="grid size-[88px] place-items-center bg-[#F4F4F4] text-primary">
                          <LucideIcon name="UserRound" className="size-[82px]" strokeWidth={1} />
                        </span>
                      )}
                      <div className="flex flex-col gap-[7px] text-black">
                        <NameTag className="text-[clamp(22px,1.45vw,27px)] font-medium leading-[35px] tracking-[-0.03em]">
                          {review.name}
                        </NameTag>
                        <p className="text-[18px] leading-[26px]">{review.role}</p>
                      </div>
                    </div>
                    <Image
                      src={review.companyLogo}
                      width={review.logoWidth}
                      height={34}
                      alt={review.companyName}
                      className="h-[34px] w-auto object-contain object-left"
                    />
                  </div>
                  <div aria-hidden="true" className="border-t border-[#D3D3D3]" />
                  <p className="min-h-[99px] text-[18px] leading-[26px] text-paragraph">{review.quote}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {snapCount > 1 && (
            <div className="mt-8 flex items-center gap-0.5 xl:hidden" role="group" aria-label="Testimonial pages">
              {Array.from({ length: snapCount }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to testimonial page ${index + 1}`}
                  aria-current={activeSnap === index}
                  onClick={() => swiperRef.current?.slideTo(index)}
                  className={`h-[3px] transition-all ${
                    activeSnap === index ? "w-[35px] bg-primary" : "w-2 bg-[#F6F4F2]"
                  }`}
                />
              ))}
            </div>
          )}

          <div className="mt-8 hidden items-center gap-0.5 xl:flex" role="group" aria-label="Testimonial slides">
            {testimonials.map((review, index) => (
              <button
                key={review.name}
                type="button"
                aria-label={`Show ${review.name}'s testimonial`}
                aria-current={testimonialOffset === index}
                onClick={() => setTestimonialOffset(index)}
                className={`h-[3px] transition-all ${
                  testimonialOffset === index ? "w-[35px] bg-primary" : "w-2 bg-[#F6F4F2]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
