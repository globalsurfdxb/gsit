import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import type { SectionOf } from "./pick";

export default function BlocksSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"blocks">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <Extras items={s.after} />
    </Shell>
  );
}
