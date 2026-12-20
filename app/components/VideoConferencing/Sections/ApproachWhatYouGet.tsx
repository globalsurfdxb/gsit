import React from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "../../common/LucideIcon";

export interface HandoverItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

interface WhatYouReceiveProps {
  tag?: string;
  heading?: string;
  subhead?: string;
  items: HandoverItem[];
  redtheme?: boolean;
  iconbg?: string;
}

// "At Handover / What you receive" block under the deployment steps (video conferencing page).
// Heading uses the site's section header (h2); each card title is an h3.
export const WhatYouReceive: React.FC<WhatYouReceiveProps> = ({
  tag = "At Handover",
  heading = "What you receive",
  subhead = "Detailed handover documentation equips administrators and staff to manage installed room technology confidently.",
  items,
  redtheme = false,
  iconbg,
}) => {
  return (
    <div className="mt-82 border-t border-[#E6E6E6] pt-82">
      <SectionHeader data={{ tag, heading, highlightLast: 1, subhead }} variant="subtitle" />

      {/* 1 column on mobile, 2 on small tablets, 3 on tablet/laptop, one row of 5 on desktop */}
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-52 lg:grid-cols-3 xl:grid-cols-5 2xl:gap-x-10">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col items-start text-left">
            <div
              className={`flex h-[58px] w-[58px] items-center justify-center rounded-lg ${
                redtheme ? "bg-transparent" : (iconbg ?? "bg-[#EEF5FF]")
              }`}
            >
              <LucideIcon
                name={item.icon}
                strokeWidth={1.25}
                className={`${redtheme ? "text-colorred" : "text-primary"} h-6 w-6 2xl:h-7 2xl:w-7`}
              />
            </div>

            <h3 className="mt-5 text-18 font-medium text-primary">{item.title}</h3>

            <p className="mt-3 text-18 text-textgray leading-[1.44444]">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatYouReceive;
