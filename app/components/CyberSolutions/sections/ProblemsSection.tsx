import ProblemSolution from "@/app/components/common/Sections/ProblemSolution";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function ProblemsSection({ s }: { s: SectionOf<"problems"> }) {
  return (
    <Anchor id={s.id}>
      <ProblemSolution
        variant="defaultBorder"
        subtitleClass="max-w-[52ch]"
        data={{ ...s.head, subhead: s.head.subhead, problemLabel: s.problemLabel, solutionLabel: s.solutionLabel, data: s.rows }}
      >
        <Extras items={s.after} />
      </ProblemSolution>
    </Anchor>
  );
}
