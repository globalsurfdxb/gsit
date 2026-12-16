import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import AudienceCards from "@/app/components/common/Sections/Solution/AudienceCards";
import type { SectionOf } from "./pick";

export default function AudienceSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"audience">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <AudienceCards items={s.items} columns={s.columns} />
      <Extras items={s.after} />
    </Shell>
  );
}
