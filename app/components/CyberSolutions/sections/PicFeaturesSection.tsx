import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import PicFeatures from "@/app/components/common/Sections/Solution/PicFeatures";
import type { SectionOf } from "./pick";

export default function PicFeaturesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"picFeatures">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <PicFeatures items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
