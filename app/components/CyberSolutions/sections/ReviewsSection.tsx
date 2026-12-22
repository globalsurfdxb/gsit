import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function ReviewsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"reviews">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <Testimonials data={s.only ? testimonialsData.review.filter((r) => s.only!.includes(r.name)) : testimonialsData.review} header={s.head} />
    </Anchor>
  );
}
