import TheRightFit from "@/app/components/ItAmcDubai/Sections/TheRightFit";
import { headerProps } from "../Sections";
import type { SectionOf } from "./pick";

export default function ChecklistsSection({ s }: { s: SectionOf<"checklists"> }) {
  return (
    <div id={s.id} className="scroll-mt-8">
      <TheRightFit {...headerProps(s.head)} fit={s.fit} subtitleClass="max-w-[39ch]" />
    </div>
  );
}
