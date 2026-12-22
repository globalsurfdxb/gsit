import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import FeatureTabs from "@/app/components/common/Sections/Solution/FeatureTabs";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function GridSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"grid">; w?: string }) {
  return (
    <Anchor id={s.id}>
      {s.tabs ? (
        <Shell head={s.head} subtitleClass={w}>
          <FeatureTabs tabs={s.tabs} columns={s.columns === 4 ? 4 : 3} allPanels={s.allTabsInHtml} />
          <Extras items={s.after} />
        </Shell>
      ) : (
        <ServicesGrid variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, data: s.items }} columns={s.columns === 4 ? 4 : 3} tint={s.tint}>
          <Extras items={s.after} />
        </ServicesGrid>
      )}
    </Anchor>
  );
}
