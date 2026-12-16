import FaqSection from "@/app/components/common/Faq/FaqSection";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function FaqBlock({ s }: { s: SectionOf<"faq"> }) {
  return (
    <Anchor id={s.id}>
      <FaqSection faqHeaderData={s.head} faqData={s.items} variant="default" numberOfListLeft={s.left} related={s.related} />
    </Anchor>
  );
}
