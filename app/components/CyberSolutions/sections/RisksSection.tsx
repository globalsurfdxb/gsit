import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import RiskCards from "@/app/components/common/Sections/Solution/RiskCards";
import type { SectionOf } from "./pick";

export default function RisksSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"risks">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <RiskCards items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
