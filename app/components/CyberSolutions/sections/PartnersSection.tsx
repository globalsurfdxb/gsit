import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import PartnerTiles from "@/app/components/common/Sections/Solution/PartnerTiles";
import type { SectionOf } from "./pick";

export default function PartnersSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"partners">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <PartnerTiles logos={s.logos} links={s.links} />
      <Extras items={s.after} />
    </Shell>
  );
}
