import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import RoleCards from "@/app/components/common/Sections/Solution/RoleCards";
import type { SectionOf } from "./pick";

export default function RolesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"roles">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <RoleCards items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
