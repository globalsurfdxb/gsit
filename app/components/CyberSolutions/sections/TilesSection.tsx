import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import TileCards from "@/app/components/common/Sections/Solution/TileCards";
import type { SectionOf } from "./pick";

export default function TilesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"tiles">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <TileCards items={s.items} small={s.small} />
      <Extras items={s.after} />
    </Shell>
  );
}
