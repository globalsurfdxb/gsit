import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import ChoiceCards from "@/app/components/common/Sections/Solution/ChoiceCards";
import type { SectionOf } from "./pick";

export default function ChoicesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"choices">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <div className="mt-52 grid gap-8">
        {s.groups.map((g, i) => (
          <ChoiceCards key={i} title={g.title} items={g.items} columns={s.columns} photo={s.photo} />
        ))}
      </div>
      <Extras items={s.after} />
    </Shell>
  );
}
