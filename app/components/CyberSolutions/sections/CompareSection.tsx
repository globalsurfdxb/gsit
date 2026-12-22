import HighlightCompare from "@/app/components/common/Sections/Solution/HighlightCompare";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import type { SectionOf } from "./pick";

export default function CompareSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"compare">; w?: string }) {
  const { after, ...rest } = s;
  return (
    <HighlightCompare {...rest} subtitleClass={w}>
      <Extras items={after} />
    </HighlightCompare>
  );
}
