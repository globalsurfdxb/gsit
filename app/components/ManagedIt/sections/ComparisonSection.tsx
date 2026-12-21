import ComparisonTableSection from "@/app/components/ItAmcDubai/Sections/ComparisonTableSection";
import type { SectionOf } from "./pick";

export default function ComparisonSection({ s, subtitleClass }: { s: SectionOf<"comparison">; subtitleClass?: string }) {
  return (
    <div id={s.id} className="scroll-mt-8">
      <ComparisonTableSection data={s.data} subtitleClass={subtitleClass} footerHeading={s.footerHeading} />
    </div>
  );
}
