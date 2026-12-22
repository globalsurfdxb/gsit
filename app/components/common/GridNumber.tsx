"use client" 
   
import GridwithNumber from "@/app/components/common/GridwithNumber"
import SectionHeader from "@/app/components/common/Heading/SectionHeader"; 
 
   

export interface FeatureItem {
 number: string;
        title: string;
        description: string;
        links?: { text: string; href: string }[];
}
export interface cddata {
   tag: string;
    heading: string;
    highlightLast: number;
    subhead?: string; 
 data: FeatureItem[]
}
interface BannerProps {
  gridclass?:string;
  boxheight?:string;  
  plain?: boolean;
  data: cddata;  
  variant: "default" | "defaultBorder" | "subtitle" |"subtitleBorder"; 
  subtitleClass?:string;  
  children?: React.ReactNode; // blocks under the steps, e.g. notes or a call-to-action band
  id?: string;
   
 
}


 
export default function GridNumber({ data, gridclass, boxheight,variant,subtitleClass, plain, children, id }: BannerProps ) { 
  return (
    <section id={id} className="bg-white py-82 rounded-2xl scroll-mt-8"> 
      <div className="container ">
         <SectionHeader data={data} variant={variant}    subtitleClass={subtitleClass} />  
         <div className="pt2 lg:pt-[24px]"> 
           <GridwithNumber data={data.data} gridclass={gridclass} boxheight={boxheight} plain={plain} />
         </div>
         {children}
      </div>
    </section>
  );
}