import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import SolutionCards from "@/app/components/common/Sections/Solution/SolutionCards";
import type { SectionOf } from "./pick";

export default function SolutionCardsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"solutionCards">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <SolutionCards items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
