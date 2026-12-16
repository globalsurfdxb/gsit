import { CtaBarView } from "../Sections";
import type { SectionOf } from "./pick";

// A standalone blue CTA bar between two sections
export default function CtaBarSection({ s }: { s: SectionOf<"ctaBar"> }) {
  return (
    <section id={s.id} className="scroll-mt-8">
      <div className="container">
        <CtaBarView c={s.cta} />
      </div>
    </section>
  );
}
