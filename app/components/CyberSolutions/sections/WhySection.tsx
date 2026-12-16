import WhyLead from "@/app/components/common/Sections/Solution/WhyLead";
import type { SectionOf } from "./pick";

export default function WhySection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"why">; w?: string }) {
  return <WhyLead {...s} subtitleClass={w} />;
}
