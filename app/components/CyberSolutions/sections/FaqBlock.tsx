import FaqSection from "@/app/components/common/Faq/FaqSection";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function FaqBlock({ s, w }: { s: SectionOf<"faq">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <FaqSection faqHeaderData={s.head} faqData={s.items} variant="default" numberOfListLeft={s.left} related={s.related} subtitleClass={w} showAllOnMobile={s.showAllOnMobile} />
    </Anchor>
  );
}
