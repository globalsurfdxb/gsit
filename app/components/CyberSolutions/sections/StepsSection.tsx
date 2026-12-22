import GridNumber from "@/app/components/common/GridNumber";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function StepsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"steps">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <GridNumber
        data={{ ...s.head, data: s.items }}
        variant="defaultBorder"
        subtitleClass={w}
        plain={s.plain}
        gridclass={s.columns === 5 ? "grid-cols-1 md:grid-cols-3 xl:grid-cols-5" : s.columns === 4 ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4" : `grid-cols-1 md:grid-cols-2 ${s.plain ? "lg:grid-cols-3" : s.items.length === 5 ? "lg:grid-cols-3 2xl:grid-cols-5" : "lg:grid-cols-4"}`}
      >
        <Extras items={s.after} />
      </GridNumber>
    </Anchor>
  );
}
