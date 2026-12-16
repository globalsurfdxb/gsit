import FaqSection from "@/app/components/common/Faq/FaqSection";
import type { SectionOf } from "./pick";

export default function FaqBlock({ s }: { s: SectionOf<"faq"> }) {
  return (
    <div id={s.id} className="scroll-mt-8">
      <FaqSection faqHeaderData={s.head} faqData={s.items} variant="default" numberOfListLeft={Math.ceil(s.items.length / 2)} />
    </div>
  );
}
