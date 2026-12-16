import { Intro } from "../Sections";
import type { SectionOf } from "./pick";

export default function IntroSection({ s }: { s: SectionOf<"intro"> }) {
  return <Intro s={s} />;
}
