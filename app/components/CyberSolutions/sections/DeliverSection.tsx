import Deliver from "@/app/components/common/Sections/Solution/Deliver";
import type { SectionOf } from "./pick";

export default function DeliverSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"deliver">; w?: string }) {
  return <Deliver {...s} subtitleClass={w} />;
}
