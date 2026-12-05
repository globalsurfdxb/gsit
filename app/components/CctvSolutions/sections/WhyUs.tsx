import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import IconFeatures, { type IconFeature } from "./IconFeatures";

export interface WhyUsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  features: IconFeature[];
}

// "Why GS IT": six reasons, as an icon grid.
export default function WhyUs({ data }: { data: WhyUsData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="subtitle" subtitleClass="max-w-[110ch]" />
        <IconFeatures items={data.features} className="mt-8 lg:mt-12 2xl:mt-16" />
      </div>
    </section>
  );
}
