import { Why } from "../Sections";
import type { SectionOf } from "./pick";

export default function WhySection({ s }: { s: SectionOf<"why"> }) {
  return <Why s={s} />;
}
