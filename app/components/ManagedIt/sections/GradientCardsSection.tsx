import { GradientCards } from "../Sections";
import type { SectionOf } from "./pick";

export default function GradientCardsSection({ s }: { s: SectionOf<"gradientCards"> }) {
  return <GradientCards s={s} />;
}
