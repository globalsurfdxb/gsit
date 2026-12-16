import StatCards from "@/app/components/common/Sections/Solution/StatCards";
import type { SectionOf } from "./pick";

export default function StatsSection({ s }: { s: SectionOf<"stats"> }) {
  return <StatCards {...s} />;
}
