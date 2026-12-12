import type { ReactNode } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface NumberedGridData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { title: string; description: string }[];
  note?: string; 
}

// Numbered 3-column grid under a header and divider, with an optional note.
// Used for "Your quote" and "How we deliver"; children render below (e.g. the timeline block).
export default function NumberedGrid({
  data,
  children,
  variant = "subtitleBorder",
  gridClass = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
}: {
  data: NumberedGridData;
  children?: ReactNode;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  /** Column classes for the grid; pass full class names, e.g. "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4". */
  gridClass?: string;
}) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant}  subtitleClass="max-w-[110ch]" />

        <ol className={`mt-52 grid ${gridClass} gap-x-8 gap-y-8 lg:gap-y-12   2xl:gap-x-14`}>
          {data.items.map((it, i) => (
            <li key={it.title}>
              <span className="block select-none text-[40px] font-semibold leading-none text-[#DAE7F0] lg:text-[50px] 2xl:text-[62px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-24 font-medium tracking-[-3%] text-primary lg:mt-6">{it.title}</h3>
              <p className="mt-2 max-w-[48ch] text-16 text-paragraphlte lg:mt-4">{it.description}</p>
            </li>
          ))}
        </ol>

        {data.note && (
          <p className="mt-8 border-l-2 border-primary py-1 pl-4 text-16 text-primary lg:mt-12">{data.note}</p>
        )}

        {children}
      </div>
    </section>
  );
}
