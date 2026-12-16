import Deliver from "@/app/components/common/Sections/Solution/Deliver";
import type { SectionOf } from "./pick";

export default function DeliverSection({ s }: { s: SectionOf<"deliver"> }) {
  return <Deliver {...s} />;
}
