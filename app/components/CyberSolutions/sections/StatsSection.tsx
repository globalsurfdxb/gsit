import StatCards from "@/app/components/common/Sections/Solution/StatCards";
import type { SectionOf } from "./pick";

export default function StatsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"stats">; w?: string }) {
  return <StatCards {...s} subtitleClass={w} />;
}
