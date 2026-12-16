import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import FlowCards from "@/app/components/common/Sections/Solution/FlowCards";
import type { SectionOf } from "./pick";

export default function FlowSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"flow">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <FlowCards items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
