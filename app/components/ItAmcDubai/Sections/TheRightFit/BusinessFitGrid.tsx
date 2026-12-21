 
import BusinessFitItem from "./BusinessFitItem";
import { businessFitData } from "../../data";

import { toTitleCase } from "@/app/components/common/titleCase";
type FitList = { title: string; items: { title: string; description?: string }[] };
export type BusinessFitData = {
  business: FitList;
  challenges: FitList & { type?: "check" | "alert" }; // right column: alert icons by default
  note: { title: string; description: string };
  itemHeading?: "h3" | "h4"; // heading level of the list items (default h4)
  listHeading?: "h2" | "h3"; // heading level of the two list titles (default h2)
};

export default function BusinessFitGrid({ data = businessFitData }: { data?: BusinessFitData }) {
  const businessFit = data;
  const ListTitle = data.listHeading ?? "h2";
  return (
    <section className=" ">
      <div className="bg-bgF5F9FC p-2 md:p-4 lg:p-6 rounded-2xl mt-4  lg:mt-52">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7.5">

        {/* Business Fit */}
        <div className="flex flex-col gap-[24px] lg:gap-[32px] bg-white rounded-2xl p-4 lg:p-6">
          <ListTitle className="text-primary text-24 leading-[1.5] font-medium p-2 lg:p-4 ">
            {toTitleCase(businessFit.business.title)}
          </ListTitle>
          <div className="flex flex-col lg:px-6">
            {businessFit.business.items.map((item, i) => (
              <BusinessFitItem key={i} {...item} as={businessFit.itemHeading} type="check" />
            ))}
          </div>
        </div>

        {/* Operational Challenges */}
        <div className="flex flex-col gap-[24px] lg:gap-[32px] bg-white rounded-2xl p-4 lg:p-6">
          <ListTitle className="text-primary text-24 font-medium  leading-[1.5] p-2 lg:p-4">
            {toTitleCase(businessFit.challenges.title)}
          </ListTitle>
          <div className="flex flex-col lg:px-6">
            {businessFit.challenges.items.map((item, i) => (
              <BusinessFitItem key={i} {...item} as={businessFit.itemHeading} type={businessFit.challenges.type ?? "alert"} />
            ))}
          </div>
        </div>

      </div>

      </div>
      {/* Note */}
      <div className="bg-primary rounded-[16px] p-4 md:p-6 mt-4 lg:mt-8">
        <h3 className="text-white text-24-medium mb-4 tracking-[-3%]">
          {businessFit.note.title}
        </h3>
        <p className="text-white text-18  ">
          {businessFit.note.description}
        </p>
      </div>
    </section>
  );
}