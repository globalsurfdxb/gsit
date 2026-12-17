import type { ReactNode } from "react";
import Deliver from "@/app/components/common/Sections/Solution/Deliver";
import type { SectionOf } from "./pick";

// art: optional illustration in the navy card instead of its icon chip
export default function DeliverSection({ s, w = "max-w-[52ch]", art }: { s: SectionOf<"deliver">; w?: string; art?: ReactNode }) {
  return <Deliver {...s} subtitleClass={w} art={art} />;
}
