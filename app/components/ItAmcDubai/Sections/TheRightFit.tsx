"use client";

 
import "swiper/css";
import "swiper/css/pagination";
import SectionHeader from "@/app/components/common/Heading/SectionHeader"; 
 
import BusinessFitGrid, { type BusinessFitData } from "./TheRightFit/BusinessFitGrid";
 

  
  interface BlogCardProps {
tag: string;
    heading: string;
    highlightLast: number;
    subhead: string;
   
} 
interface SliderKnowledgeInsightsProps {
  data: BlogCardProps;
  variant: "default" | "defaultBorder" | "subtitle" |"subtitleBorder"; 
  subtitleClass?:string;
  fit?: BusinessFitData; // the two lists and the note; defaults to the IT AMC content
} 
export default function TheRightFit({ data,variant,subtitleClass,fit }: SliderKnowledgeInsightsProps) {  
 

  return (
    <section className="bg-white rounded-2xl py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={'subtitleClass'} />

        <BusinessFitGrid data={fit} />
        

        
      </div>
    </section>
  );
}