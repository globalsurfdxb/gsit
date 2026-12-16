import CoverageModelsSection from "@/app/components/ItAmcDubai/Sections/coverageModels";
import { CtaBarView, InfoBoxView } from "../Sections";
import type { SectionOf } from "./pick";

export default function TagCardsSection({ s }: { s: SectionOf<"tagCards"> }) {
  return (
    <CoverageModelsSection
      id={s.id}
      data={{ header: s.head, models: s.items.map((m, i) => ({ id: String(i), ...m })) }}
    >
      {s.box && <InfoBoxView b={s.box} />}
      {s.cta && <CtaBarView c={s.cta} />}
    </CoverageModelsSection>
  );
}
