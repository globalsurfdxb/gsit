import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import ServiceRows from "@/app/components/common/Sections/Solution/ServiceRows";
import type { SectionOf } from "./pick";

export default function ServicesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"services">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <ServiceRows items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
