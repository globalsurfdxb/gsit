import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import type { SectionOf } from "./pick";

export default function ReviewsSection({ s }: { s: SectionOf<"reviews"> }) {
  return <Testimonials data={testimonialsData.review} header={s.head} />;
}
