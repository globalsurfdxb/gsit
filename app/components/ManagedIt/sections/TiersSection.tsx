import SlaEscalationSection from "@/app/components/ItAmcDubai/Sections/SlaEscalationSection";
import { CtaBarView } from "../Sections";
import type { SectionOf } from "./pick";

export default function TiersSection({ s }: { s: SectionOf<"tiers"> }) {
  return (
    <SlaEscalationSection id={s.id} data={s.data}>
      {s.cta && <CtaBarView c={s.cta} />}
    </SlaEscalationSection>
  );
}
