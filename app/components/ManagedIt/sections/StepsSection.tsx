import { Steps } from "../Sections";
import type { SectionOf } from "./pick";

export default function StepsSection({ s }: { s: SectionOf<"steps"> }) {
  return <Steps s={s} />;
}
