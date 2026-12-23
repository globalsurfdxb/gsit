import RelatedServices from "@/app/components/ItAmcDubai/Sections/RelatedServices";
import { headerProps } from "../Sections";
import type { SectionOf } from "./pick";

export default function RelatedSection({ s }: { s: SectionOf<"related"> }) {
  return (
    <RelatedServices
      {...headerProps(s.head)}
      desktopGrid={s.desktopGrid}
      data={{ ...s.head, relatedServicesData: s.items.map((it) => ({ ...it, featured: false })) }}
    />
  );
}
