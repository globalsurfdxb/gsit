"use client";

import { useState } from "react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

interface FiberSplicePointsData {
  header: SectionHeaderData;
  buttons: readonly { text: string; href: string; primary?: boolean }[];
  listTitle: string;
  points: readonly { number: string; title: string; description: string }[];
}

/**
 * "Where Your Fiber Is Spliced" (Figma 322:12433). The highlighted row follows hover / focus /
 * click, and the first row is highlighted by default as in the design.
 */
export default function FiberSplicePoints({ data }: { data: FiberSplicePointsData }) {
  const [active, setActive] = useState(0);
  const last = data.points.length - 1;

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-8 xl:grid-cols-2 xl:gap-[42px]">
        <div className="min-w-0">
          <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          <div className="mt-8 flex flex-wrap gap-4">
            {data.buttons.map((button) => (
              <CustomButton
                key={button.text}
                text={button.text}
                href={button.href}
                icon="/assets/images/icons/fullarrow.svg"
                bgButton={button.primary ? "bg-primary" : "bg-white"}
                dark={!!button.primary}
              />
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-8 rounded-2xl bg-gradient-to-bl from-[#F6F6F6] to-white p-4 sm:p-6">
          <p className="text-18-medium text-primary">{data.listTitle}</p>
          <ol className="flex flex-col gap-4">
            {data.points.map((point, index) => {
              const on = active === index;
              return (
                <li
                  key={point.number}
                  tabIndex={0}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`flex cursor-pointer items-start gap-4 py-6 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary/40 ${
                    index === last ? "" : `border-b ${on ? "border-primary" : "border-[#D3D3D3]"}`
                  }`}
                >
                  <span
                    className={`grid size-[42px] shrink-0 place-items-center rounded-lg text-18 transition-colors duration-300 ${
                      on ? "bg-primary text-white" : "bg-[#F8F9FD] text-primary"
                    }`}
                  >
                    {point.number}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <h3 className={`text-18-medium transition-colors duration-300 ${on ? "text-primary" : "text-paragraph"}`}>
                      {point.title}
                    </h3>
                    <p className={`text-18 transition-colors duration-300 ${on ? "text-paragraph" : "text-[#A9A9A9]"}`}>
                      {point.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
