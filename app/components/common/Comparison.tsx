"use client" 
 
import SectionHeader from "@/app/components/common/Heading/SectionHeader"; 
import ComparisonTable from "@/app/components/common/Difference/ComparisonTable";   
import Cta from "@/app/components/common/Cta";
 
  export interface tabledata {
  scenario: string; without: string; with: string;
}

export interface FeatureItem {
 scenario: string; without: string; with: string;// renamed from btndata to match actual data
}
export interface ctatype {
  title?: string;
  description?: string;
  button: string;
  href?: string; // optional button target (Cta already uses it); without it the button has no target, as before
  background?: string;
}
export interface cddata {
 tag: string; heading: string; highlightLast: number; subhead?: string;
  headers:FeatureItem;
  table:tabledata[]; 
    cta?: ctatype;
}
interface BannerProps {
  competitorData: cddata; 
  variant: "default" | "defaultBorder" | "subtitle" |"subtitleBorder"; 
  subtitleClass?:string;
  gridclass?:string;
  classdesc?:string;
  scenarioColClass?: string; // opt-in: phone width of the first column (see ComparisonTable)
  withFirstOnMobile?: boolean; // opt-in: up to 430px the "with" column comes before "without" (see ComparisonTable)
  scenarioAsText?: boolean; // opt-in: the "Scenario" column label is a <p>, not an <h3> (see ComparisonTable)
}
     
 
export default function Comparison({ competitorData, subtitleClass ,variant,gridclass,classdesc,withFirstOnMobile,scenarioColClass,scenarioAsText}: BannerProps ) { 
 
  return (
    <section className="bg-white py-82 rounded-2xl"> 
      <div className="container ">
         <SectionHeader data={competitorData}  variant={variant}   subtitleClass={subtitleClass}    /> 
         <ComparisonTable  data={competitorData.table}  headers={competitorData.headers} gridclass={gridclass} withFirstOnMobile={withFirstOnMobile} scenarioColClass={scenarioColClass} scenarioAsText={scenarioAsText}/>
                {competitorData.cta && (  <Cta items={competitorData.cta}classdesc={classdesc} classcta="mt-52"/>
                )}
     
      </div>
    </section>
  );
}