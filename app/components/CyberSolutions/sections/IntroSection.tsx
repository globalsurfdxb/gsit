import Intro from "@/app/components/common/Sections/Solution/Intro";
import type { SectionOf } from "./pick";

export default function IntroSection({ s }: { s: SectionOf<"intro"> }) {
  return <Intro {...s} />;
}
