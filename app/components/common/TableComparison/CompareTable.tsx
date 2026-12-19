// components/TechMediumSection.tsx
"use client";

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import Cta from "@/app/components/common/Cta";
import TechMediumTable, { type ColumnWidth, type TableColumn, type TableRow } from "./Table";

import { toTitleCase } from "@/app/components/common/titleCase";
export interface ctatype {
  title?: string;
  description?: string;
  button: string;
  href?: string; // where the button goes
  background?: string; 
}
export interface roomreadingtype {
  title?: string;
  items?: string[];
}

export interface TechMediumTableData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead?: string;
  cta?: ctatype;
  roomreading?: roomreadingtype;
  columns: TableColumn[];
  rows: TableRow[];
}
interface TechMediumSectionProps {
  data: TechMediumTableData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  columnwidth?: ColumnWidth;
  classtitle?:string
  classdesc?:string
}

export default function TechMediumSection({
  data,
  variant = "default",
  subtitleClass,
  columnwidth,
  classtitle,
  classdesc
}: TechMediumSectionProps) {
  return (
    <section className="bg-white rounded-2xl py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        <TechMediumTable columns={data.columns} rows={data.rows} columnwidth={columnwidth} />

        {data.roomreading && (
          <div className="pt-6 lg:pt-10.5">
            <h2 className="text-primary text-27 font-medium tracking-[-3%] pb-6 border-b border-[#D3D3D3]">
              {toTitleCase(data.roomreading.title)}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-7.5 gap-y-6 lg:gap-y-8 mt-4 lg:mt-6 2xl:mt-10.5">
              {data.roomreading.items?.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="mt-[6px] shrink-0 w-[12px] h-[12px] bg-primary" />
                  <p className="text-paragraph text-18 tracking-[-3%] m-0">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.cta && <Cta items={data.cta} classtitle={classtitle} classdesc={classdesc} classcta="mt-52" />}
      </div>
    </section>
  );
}