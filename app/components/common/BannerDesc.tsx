"use client";


import CustomButton from "@/app/components/common/CustomButton"; 
import { useEffect, useRef, useState } from "react"; 
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import Image from "next/image";

export interface FeatureItem {
  backgroundImage: string;
    mobbanner: string;
    // Set: the photos become real images with alt text (same crop and position as the background).
    // Left off: CSS background photos with no alt, as before.
    backgroundImageAlt?: string;
    mobbannerAlt?: string; // phone photo's alt; defaults to backgroundImageAlt
    tag: string;
    heading: string;
    highlightLast: number;
    primarytext?:string;
    description: string[];
    button?: {
    title: string;
    link: string;
}
}

interface WhatWeOfferProps {
  data: FeatureItem; 
  spacey?:string;
  maxw?:string;
  mobileFit?: boolean; // phones: photo across the top at full width (not zoomed to cover the section), white below
  headingAs?: "h1" | "h2"; // tag of the heading (default h1)
  mobileFadeRatio?: string; // phones, opt-in: width/height of the mobile photo (e.g. "1535/1024"); fades its bottom edge into the white below
  strongOverlay?: boolean; // desktop, opt-in: a wider, more opaque white overlay behind the text (also on 3xl screens); default off
  // phones, opt-in (with backgroundImageAlt): the mobile photo as a block of this height in px at the top (e.g. 340),
  // cropped to fill the width and fading into white; set spacey's top padding to match. Off: the photo fills the section, as before.
  mobileImageHeight?: number;
  mobileImagePosition?: string; // with mobileImageHeight: the part of the photo kept (CSS object-position, default "center")
}

export default function BannerDesc({ data, spacey="py-82 2xl:py-[152px]",maxw="max-w-[61ch]", mobileFit = false, headingAs = "h1", mobileFadeRatio, strongOverlay = false, mobileImageHeight, mobileImagePosition = "center" }: WhatWeOfferProps) {
 
 

   const [isMobile, setIsMobile] = useState(false);

  const sourceRef = useRef<HTMLDivElement>(null); 

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  

  const imageAlt = data.backgroundImageAlt;

  return (
    <section
      className={`w-full bg-cover  rounded-2xl relative  overflow-hidden ${mobileImageHeight && imageAlt ? "max-md:bg-white" : ""} ${isMobile ? (mobileFit ? "bg-top bg-white bg-no-repeat" : "bg-top") : "bg-right"} ${imageAlt ? "isolate" : ""}`}
    style={imageAlt ? undefined : {
        backgroundImage: `url('${isMobile ? data.mobbanner : data.backgroundImage}')`,
        ...(isMobile && mobileFit ? { backgroundSize: "100% auto" } : {}),
      }}
    >
      {/* With alt text: the photos as images behind everything (isolate keeps -z-10 inside this section) */}
      {imageAlt && (
        <>
          <Image src={data.backgroundImage} alt={imageAlt} fill sizes="100vw" className="-z-10 hidden md:block object-cover object-right" />
          {mobileImageHeight ? (
            <div className="-z-10 md:hidden absolute inset-x-0 top-0 overflow-hidden rounded-t-2xl" style={{ height: `${mobileImageHeight}px` }}>
              <Image src={data.mobbanner} alt={data.mobbannerAlt ?? imageAlt} fill sizes="100vw" className="object-cover" style={{ objectPosition: mobileImagePosition }} />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent to-white" />
            </div>
          ) : (
            <Image src={data.mobbanner} alt={data.mobbannerAlt ?? imageAlt} fill sizes="100vw" className={`-z-10 md:hidden object-top ${mobileFit ? "object-contain" : "object-cover"}`} />
          )}
        </>
      )}

         {strongOverlay ? (
           <div className="hidden rounded-2xl md:block absolute inset-0 md:max-w-full 2xl:max-w-[85%] 3xl:max-w-[1400px] bg-[linear-gradient(270.05deg,#ffffff26_0%,#ffffffcc_30%,#fffffffa_58%_100%)] 3xl:3xl:max-w-[1400px] 3xl:bg-[linear-gradient(270.05deg,#ffffff00_0%,#ffffffd9_30%,#ffffff00_50%_100%)]" />
         ) : (
           <div className="hidden rounded-2xl md:block 3xl:hidden -left-13 md:left-0 absolute inset-0 md:max-w-[90%] 2xl:max-w-[75%] 3xl:max-w-[1222px] bg-[linear-gradient(270.05deg,rgba(227,226,228,0)_0.04%,rgba(255,255,255,0.8)_23.62%,#FFFFFF_55.84%,#FFFFFF_93.96%)]  " />
         )}
          <div className="md:hidden absolute rounded-2xl bottom-[-1px] h-[70%] w-full bg-[linear-gradient(0deg,#fff_0%,#ffffffc7_50.61%,#ffffffc9_39.61%,#fff0_88.38%)]"
     ></div>
      {/* Phones, opt-in: fade the bottom of the photo into the white below it */}
      {mobileFadeRatio && (
        <div
          className="md:hidden absolute top-0 left-0 w-full box-content pb-1.5 bg-linear-to-b from-transparent from-55% to-white to-92%"
          style={{ aspectRatio: mobileFadeRatio }}
        />
      )}
      <div className="container md:bg-none bg-[linear-gradient(0deg,#FFFFFF_0%,_#FFFFFF_45.14%,_rgba(255,_255,_255,_0)_76.96%)] rounded-2xl">
        <div className="" >
          <div className={`${spacey} relative`}  ref={sourceRef}>
            <div className="relative flex flex-col gap-6 md:gap-10.5">
            <div>
                <SectionTag text={data.tag} />
            <div className="mt-4 md:mt-[26px]">
              <HeadingTag
                as={headingAs}
                highlightLast={data.highlightLast}
                className="text-heading lg:!whitespace-normal  "
                text={data.heading}
                titlebrake=""
              />
            </div>
            </div>
            <div>
              
            <div> 
                 {data.description.map((point, i) => (
          <p key={i} className={`text-paragraph text-18 ${maxw} mb-4 lg:mb-6 last:mb-0 lg:last:mb-0`} >{point}</p>
              ))}
             {data.primarytext &&(
           <p   className={`text-primary text-18  ${maxw} mt-4 lg:mt-52`} >{data.primarytext}</p>
             )              
             }
             {data.button &&(
                    <div className="lg:pt-2 2xl:pt-4.5">
                      <CustomButton
                       text={data.button.title}
                       icon="/assets/images/icons/fullarrow.svg"
                       bgButton="bg-primary !px-2 md:!px-8"
                       dark={true}
                       href={data.button.link}
                      /> 
                    </div> 
             )       
             }
            </div>
            
            
            </div> 
            
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}