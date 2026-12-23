"use client";

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import Cta from "@/app/components/common/Cta";

export interface dataitem {
    tag: string;
    heading: string;
    highlightLast: number;
    subhead: string;
    tablecolumn: {
        key: string;
        label: string;
    }[];
    items: {
        key1: string;
        key2?: string;
        key3?: string;
        key4?: string;
        key5?: string;
    }[];
    cta: {
        title: string;
        description: string;
        button: string;
        href?: string; // optional button target (default: no link)
        background: string;
    };
}
interface LearningEnvironmentsProps {
  data: dataitem;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  classdesc?:string;
  freezeFirstColumn?: boolean;
}
  export default function ThrowDistanceGuide({
  data,
  variant,
  subtitleClass,
  classdesc,
  freezeFirstColumn = false
}: LearningEnvironmentsProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        {/* Table */}
        <div className="border border-[#d3d3d3] rounded-2xl overflow-hidden bg-white mt-52">
          <div
            className="overflow-x-auto"
            tabIndex={freezeFirstColumn ? 0 : undefined}
            role={freezeFirstColumn ? "region" : undefined}
            aria-label={freezeFirstColumn ? "Zone planning table" : undefined}
          >
            <table className={`w-full border-collapse ${freezeFirstColumn ? "min-w-[802px] table-fixed lg:min-w-[900px] lg:table-auto" : "min-w-[900px]"}`}>
              {/* Below 1024px: column widths follow their content (narrow sticky name column, short zone counts,
                  wide room for the two long text columns). From 1024px the table is as it was: auto widths, no frozen column */}
              {freezeFirstColumn && (
                <colgroup>
                  <col className="w-[150px] lg:w-auto" />
                  <col className="w-[132px] lg:w-auto" />
                  <col className="w-[260px] lg:w-auto" />
                  <col className="w-[260px] lg:w-auto" />
                </colgroup>
              )}
              <thead>
                <tr className="bg-[#F6F6F6] border-b border-[#d3d3d3]">
                  {data.tablecolumn.map((col) => (
                    <th
                      key={col.key}
                      className={`text-left text-18 3xl:!leading-[1.778] font-medium text-paragraph px-4 py-5 3xl:py-6 ${freezeFirstColumn && col.key === "key1" ? "sticky left-0 z-10 break-words whitespace-normal bg-[#F6F6F6] shadow-[inset_-1px_0_0_#d3d3d3,6px_0_8px_-6px_rgb(0_0_0_/_0.18)] lg:static lg:shadow-none lg:whitespace-nowrap" : freezeFirstColumn ? "break-words whitespace-normal lg:whitespace-nowrap" : "whitespace-nowrap"}`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.items.map((row, i) => (
                  <tr
                    key={i}
                    className={i !== data.items.length - 1 ? "border-b border-[#d3d3d3]" : ""}
                  >
                    <td className={`px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-paragraph ${freezeFirstColumn ? "sticky left-0 z-[1] break-words whitespace-normal bg-white shadow-[inset_-1px_0_0_#d3d3d3,6px_0_8px_-6px_rgb(0_0_0_/_0.18)] lg:static lg:shadow-none lg:whitespace-nowrap" : "whitespace-nowrap"}`}>
                      {row.key1}
                    </td>
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray ">
                      {row.key2}
                    </td>
                    {row.key3&&(
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray ">
                      {row.key3}
                    </td>
                    )}
                    {row.key4&&(
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray ">
                      {row.key4}
                    </td>
                    )}
                    {row.key5&&(
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray">
                      {row.key5}
                    </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {data.cta.title && (
          <Cta items={data.cta} classdesc={classdesc} classcta="mt-4 lg:mt-52"/>
        )}
      </div>
    </section>
  );
}
