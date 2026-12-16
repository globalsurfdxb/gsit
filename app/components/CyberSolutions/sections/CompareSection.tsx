import HighlightCompare from "@/app/components/common/Sections/Solution/HighlightCompare";
import type { SectionOf } from "./pick";

export default function CompareSection({ s }: { s: SectionOf<"compare"> }) {
  return <HighlightCompare {...s} />;
}
