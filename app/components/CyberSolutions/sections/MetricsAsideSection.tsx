import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import MetricsAside from "@/app/components/common/Sections/Solution/MetricsAside";
import type { SectionOf } from "./pick";

export default function MetricsAsideSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"metricsAside">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <MetricsAside metrics={s.metrics} aside={s.aside} />
      <Extras items={s.after} />
    </Shell>
  );
}
