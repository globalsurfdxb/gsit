"use client"

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import ComparisonOneTable from "@/app/components/common/Difference/ComparisonOneTable"

export interface tabledata {
  scenario: string; with: string;
}

export interface FeatureItem {
  scenario: string; with: string;
}
export interface cddata {
  tag: string; heading: string; highlightLast: number; subhead?: string;
  headers: FeatureItem;
  table: tabledata[];
  cta?: {
    title?: string;
    description?: string;
    button?: string;
    href?: string; // where the button links
    background?: string; 
}
}
interface BannerProps {
  competitorData: cddata;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  theme?: "light" | "dark"; 
  gridclass?:string;
  headerAs?: "h3" | "p"; // tag of the table's two column labels (default h3)
  rowTitleAs?: "h3" | "h4"; // optional: tag of each row title in the table (default h3)
}

export default function ComparisonOne({ competitorData, variant, subtitleClass, theme = "light" , gridclass, headerAs, rowTitleAs}: BannerProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container ">
        <SectionHeader data={competitorData} variant={variant} subtitleClass={subtitleClass} />
        <ComparisonOneTable 
        
        data={competitorData.table}  cta={competitorData.cta} headers={competitorData.headers} theme={theme} gridclass={gridclass} headerAs={headerAs} rowTitleAs={rowTitleAs} />
      </div>
    </section>
  );
}