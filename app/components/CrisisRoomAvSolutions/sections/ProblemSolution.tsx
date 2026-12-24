import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { keepCaseWords } from "@/app/components/common/KeepCase";

interface Cell {
  title: string;
  text: string;
}

export interface ProblemsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  problemsLabel: string; // column label, desktop
  solutionsLabel: string;
  problemTag: string; // label on each card, phones and tablets (no column labels there)
  solutionTag: string;
  rows: { problem: Cell; solution: Cell }[];
}

const label = "text-[14px] uppercase tracking-[0.06em]";

// Problem and solution rows: problem card, arrow, solution card. Below 800px each pair stacks as one joined card.
export default function ProblemSolution({ data }: { data: ProblemsData }) {
  return (
    <section id="problems" className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" />

        <div className="mt-52 grid gap-4 md:gap-3">
          <div aria-hidden="true" className={`hidden grid-cols-[1fr_56px_1fr] px-1 pb-1 md:grid ${label}`}>
            <span className="text-paragraph">{keepCaseWords(data.problemsLabel)}</span>
            <span />
            <span className="text-primary">{keepCaseWords(data.solutionsLabel)}</span>
          </div>

          {data.rows.map((row) => (
            <div key={row.problem.title} className="grid md:grid-cols-[1fr_56px_1fr] md:items-stretch">
              <div className="flex flex-col gap-2 rounded-t-2xl bg-[#F6F6F6] px-[26px] py-6 md:rounded-2xl">
                <span className={`text-[12px] uppercase tracking-[0.06em] text-paragraph md:hidden`}>{keepCaseWords(data.problemTag)}</span>
                <h3 className="text-[22px] font-medium leading-[1.3] tracking-[-0.03em] text-[#2b2b2b]">{row.problem.title}</h3>
                <p className="text-[17px] leading-[1.55] text-paragraph">{row.problem.text}</p>
              </div>
              <div aria-hidden="true" className="hidden place-items-center text-primary md:grid">
                <span className="grid size-[34px] place-items-center rounded-full border border-[#D3D3D3] bg-white">
                  <ArrowRight strokeWidth={1.6} className="size-5" />
                </span>
              </div>
              <div className="flex flex-col gap-2 rounded-b-2xl border border-t-0 border-[#D6E4FA] bg-[#EEF5FF] px-[26px] py-6 md:rounded-2xl md:border-t">
                <span className={`text-[12px] uppercase tracking-[0.06em] text-primary md:hidden`}>{keepCaseWords(data.solutionTag)}</span>
                <h3 className="text-[22px] font-medium leading-[1.3] tracking-[-0.03em] text-primary">{row.solution.title}</h3>
                <p className="text-[17px] leading-[1.55] text-paragraph">{row.solution.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
