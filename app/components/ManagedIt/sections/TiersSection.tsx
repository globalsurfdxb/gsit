import SlaEscalationSection from "@/app/components/ItAmcDubai/Sections/SlaEscalationSection";
import { CtaBarView, InfoBoxView } from "../Sections";
import type { SectionOf } from "./pick";

export default function TiersSection({ s }: { s: SectionOf<"tiers"> }) {
  return (
    <SlaEscalationSection id={s.id} data={s.data}>
      {s.box && <InfoBoxView b={s.box} />}
      {s.cta && <CtaBarView c={s.cta} />}
    </SlaEscalationSection>
  );
}
