import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import UseCards from "@/app/components/common/Sections/Solution/UseCards";
import type { SectionOf } from "./pick";

export default function UseCardsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"useCards">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <UseCards items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
