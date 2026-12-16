import Intro from "@/app/components/common/Sections/Solution/Intro";
import type { SectionOf } from "./pick";

export default function IntroSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"intro">; w?: string }) {
  return <Intro {...s} />;
}
