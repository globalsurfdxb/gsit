import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import TypeTabs from "@/app/components/common/Sections/Solution/TypeTabs";
import type { SectionOf } from "./pick";

export default function TypeTabsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"typeTabs">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <TypeTabs id={s.id ?? "types"} label={s.label} items={s.items} plain={s.plain} initial={s.initial} />
      <Extras items={s.after} />
    </Shell>
  );
}
