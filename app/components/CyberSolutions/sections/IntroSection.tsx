import type { ReactNode } from "react";
import Intro from "@/app/components/common/Sections/Solution/Intro";
import type { SectionOf } from "./pick";

// art: optional inline illustration in place of the photo (split layout)
export default function IntroSection({ s, art }: { s: SectionOf<"intro">; w?: string; art?: ReactNode }) {
  return <Intro {...s} art={art} />;
}
