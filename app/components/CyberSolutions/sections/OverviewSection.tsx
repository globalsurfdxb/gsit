import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function OverviewSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"overview">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <OverviewBento variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, layout: s.layout, data: s.tiles }}>
        <Extras items={s.after} />
      </OverviewBento>
    </Anchor>
  );
}
