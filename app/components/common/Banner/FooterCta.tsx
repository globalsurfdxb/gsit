"use client";


import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag"; 
import CustomButton from "../CustomButton";
import Image from "next/image";
import type { CSSProperties } from "react";
 

export interface FeatureItem { 
    backgroundImage: string;
    backgroundImageAlt?: string;
    mobbanner: string;
    tag: string;
    heading: string;
    highlightLast: number;
    description?: string;
    cta: string;
    ctaHref?: string;
    ctaHideUrl?: boolean; // same-page ctaHref ("#…"): a button instead of a link, so no address shows on hover (default off)
    secondaryCta?: string;
    secondaryCtaHref?: string;
    secondaryIcon?: string; // lucide icon shown before the second button's text (e.g. "Phone"); the button then has no arrow
    points?: string[];
}

interface ctaProps {
  data: FeatureItem; 
  descclass?:string;
  sectionspace?:string; // spacing of the text block; its top padding applies from 768px (phones show the photo above the text)
  mobileImageRatio?: string; // phones: shape of the photo block above the text, cropped to fit (default "4/3")
  mobileImagePosition?: string; // phones: which part of the photo the crop keeps (default "center"), e.g. "top"
  mobileImageHeight?: number; // phones, opt-in: a fixed height in px for the photo block (e.g. 340), in place of mobileImageRatio
  smoothMobileFade?: boolean; // phones, opt-in: a taller, gradual fade from the photo into the white text area (default: short fade)
  hideOverlay?: boolean; // from 768px: leave out the white gradient over the photo (default off)
  hideOverlay3xl?: boolean; // opt-in: keep the white gradient below 3xl (1715px) and leave it out from 3xl up
  // No longer used: phones now show the photo as its own block above the text. Kept so existing pages still compile.
  mobileBgSize?: string;
  mobileFadeRatio?: string;
}

export default function FooterCta({ data, descclass, sectionspace = "", mobileImageRatio = "4/3", mobileImagePosition = "center", mobileImageHeight, smoothMobileFade = false, hideOverlay = false, hideOverlay3xl = false }: ctaProps) {
  return (
    <section
      className="relative flex w-full flex-col overflow-hidden rounded-2xl bg-white md:min-h-[60dvh] md:flex-row md:items-center md:bg-cover md:bg-right md:bg-no-repeat md:bg-[image:var(--cta-bg)] xl:min-h-[81.913dvh]"
      style={data.backgroundImageAlt ? undefined : ({ "--cta-bg": `url('${data.backgroundImage}')` } as CSSProperties)}
    >
      {/* Phones: the mobile photo as its own block at the top, cropped to fit, fading into the white text area below */}
      <div className="relative w-full overflow-hidden rounded-t-2xl md:hidden" style={mobileImageHeight ? { height: `${mobileImageHeight}px` } : { aspectRatio: mobileImageRatio }}>
        <Image
          src={data.mobbanner}
          alt={data.backgroundImageAlt ?? ""}
          fill
          sizes="(max-width: 767px) 100vw, 1px"
          className="object-cover"
          style={{ objectPosition: mobileImagePosition }}
        />
        {smoothMobileFade ? (
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.12)_25%,rgba(255,255,255,0.4)_50%,rgba(255,255,255,0.75)_72%,rgba(255,255,255,0.94)_88%,#fff_100%)]" />
        ) : (
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent to-white" />
        )}
      </div>
      {/* From 768px: the desktop photo fills the section behind the text */}
      {data.backgroundImageAlt && (
        <Image
          src={data.backgroundImage}
          alt={data.backgroundImageAlt}
          fill
          sizes="(min-width: 768px) 100vw, 1px"
          className="hidden object-cover object-right md:block"
        />
      )}
      {/* White behind the text, fading to transparent on the right (desktop) */}
      {!hideOverlay && (
        <div className={`hidden md:block ${hideOverlay3xl ? "3xl:hidden " : ""}absolute inset-0 bg-linear-to-r from-white from-40% via-white/80 via-60% to-transparent`} />
      )}
      <div className="container relative z-[1] rounded-2xl">
        <div className="" >
          <div className={`${sectionspace} py-52 relative w-fit max-md:pt-2!`}>
            <div className="relative flex flex-col gap-6 2xl:gap-6">
            <div>
              {data.tag && (
                <SectionTag text={data.tag} />
              )}
            <div className={`${data.tag ?'mt-4 md:mt-6.5':''}   `}>
              <HeadingTag
                as="h2"
                highlightLast={data.highlightLast}
                className="text-heading  md:whitespace-pre-line"
                text={data.heading}
                titlebrake="hidden " 
              />
            </div>
             {data.description &&(<div><p className={`text-18 text-paragraph ${descclass} mt-4 2xl:mt-6`}>{data.description}</p></div>)}
            </div>
            {data?.points && data?.points.length > 0 &&(
            <div className="grid grid-cols-1 md:grid-cols-[max-content_max-content] w-fit gap-2 md:gap-6 xl:md:gap-x-[52px]">
              {data.points.map((item, i) => (
                <div className="flex gap-2 items-center" key={i}>
                  <div className="flex gap-2 items-center w-5 h-5 rounded-full bg-primary justify-center">
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.75 2.75L2.75 4.75L6.75 0.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="text-primary text-18">{item}</p>
                </div>
              ))}
            </div>
            )}
            </div>
            <div className={`pt-6 md:pt-8 flex flex-col md:flex-row md:items-center gap-4`}>
              <CustomButton  text={data.cta} dark={true} href={data.ctaHref} hideUrl={data.ctaHideUrl}
              icon="/assets/images/icons/fullarrow.svg"/>
              {data.secondaryCta && (
                <CustomButton text={data.secondaryCta} dark={false} bgButton="bg-white" href={data.secondaryCtaHref}
                leadingIcon={data.secondaryIcon}
                icon={data.secondaryIcon ? "" : "/assets/images/icons/fullarrow.svg"}/>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
