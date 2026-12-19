"use client";


import CustomButton from "@/app/components/common/CustomButton"; 
import { useEffect, useRef, useState } from "react"; 
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag"; 

export interface FeatureItem {
  backgroundImage: string;
    mobbanner: string;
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
}

export default function BannerDesc({ data, spacey="py-82 2xl:py-[152px]",maxw="max-w-[61ch]", mobileFit = false, headingAs = "h1" }: WhatWeOfferProps) {
 
 

   const [isMobile, setIsMobile] = useState(false);

  const sourceRef = useRef<HTMLDivElement>(null); 

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  

  return (
    <section
      className={`w-full bg-cover  rounded-2xl relative  overflow-hidden ${isMobile ? (mobileFit ? "bg-top bg-white bg-no-repeat" : "bg-top") : "bg-right"}`}
    style={{
        backgroundImage: `url('${isMobile ? data.mobbanner : data.backgroundImage}')`,
        ...(isMobile && mobileFit ? { backgroundSize: "100% auto" } : {}),
      }}
    >   
 
         <div className="hidden rounded-2xl md:block 3xl:hidden -left-13 md:left-0 absolute inset-0 md:max-w-[90%] 2xl:max-w-[75%] 3xl:max-w-[1222px] bg-[linear-gradient(270.05deg,rgba(227,226,228,0)_0.04%,rgba(255,255,255,0.8)_23.62%,#FFFFFF_55.84%,#FFFFFF_93.96%)]  " />
          <div className="md:hidden absolute rounded-2xl bottom-[-1px] h-[70%] w-full bg-[linear-gradient(0deg,#fff_0%,#ffffffc7_50.61%,#ffffffc9_39.61%,#fff0_88.38%)]"
     ></div>  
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