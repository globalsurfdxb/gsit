import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

// Photo link cards to related service pages
export default function RelatedSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"related">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <RelatedCards variant="defaultBorder" subtitleClass={w} data={{ ...s.head, linkLabel: "", items: s.items }} />
    </Anchor>
  );
}
