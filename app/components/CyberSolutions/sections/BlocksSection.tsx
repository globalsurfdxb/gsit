import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import type { SectionOf } from "./pick";

export default function BlocksSection({ s }: { s: SectionOf<"blocks"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <Extras items={s.after} />
    </Shell>
  );
}
