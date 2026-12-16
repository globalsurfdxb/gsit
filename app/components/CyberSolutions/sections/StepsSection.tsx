import GridNumber from "@/app/components/common/GridNumber";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function StepsSection({ s }: { s: SectionOf<"steps"> }) {
  return (
    <Anchor id={s.id}>
      <GridNumber
        data={{ ...s.head, data: s.items }}
        variant="defaultBorder"
        subtitleClass="max-w-[52ch]"
        gridclass={`grid-cols-1 md:grid-cols-2 ${s.items.length === 5 ? "lg:grid-cols-3 2xl:grid-cols-5" : "lg:grid-cols-4"}`}
      />
    </Anchor>
  );
}
