import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import FactorRows from "@/app/components/common/Sections/Solution/FactorRows";
import type { SectionOf } from "./pick";

export default function FactorRowsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"factorRows">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <FactorRows items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
