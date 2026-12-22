import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import IconRoleGrid from "@/app/components/common/Sections/IconRoleGrid";
import type { SectionOf } from "./pick";

export default function RoleGridSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"roleGrid">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <IconRoleGrid
        columns={s.columns}
        items={s.items.map((it) => ({ title: it.title, description: it.text, icon: it.icon }))}
      />
      <Extras items={s.after} />
    </Shell>
  );
}
