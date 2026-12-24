import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import SideIconCards from "@/app/components/common/Sections/Solution/SideIconCards";
import type { SectionOf } from "./pick";

export default function SideCardsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"sideCards">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <SideIconCards items={s.items} columns={s.columns} compact={s.compact} stackOnPhone={s.stackOnPhone} />
      <Extras items={s.after} />
    </Shell>
  );
}
