import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import WhatIs from "@/app/components/common/Sections/Solution/WhatIs";
import type { SectionOf } from "./pick";

export default function WhatSection({ s }: { s: SectionOf<"what"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <WhatIs lead={s.lead} paragraphs={s.paragraphs} facts={s.facts} diagram={s.diagram} />
      <Extras items={s.after} />
    </Shell>
  );
}
