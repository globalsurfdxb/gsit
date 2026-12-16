import WhyLead from "@/app/components/common/Sections/Solution/WhyLead";
import type { SectionOf } from "./pick";

export default function WhySection({ s }: { s: SectionOf<"why"> }) {
  return <WhyLead {...s} />;
}
