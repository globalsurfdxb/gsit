import HighlightCompare from "@/app/components/common/Sections/Solution/HighlightCompare";
import type { SectionOf } from "./pick";

export default function CompareSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"compare">; w?: string }) {
  return <HighlightCompare {...s} subtitleClass={w} />;
}
