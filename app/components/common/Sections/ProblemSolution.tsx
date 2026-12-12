import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

interface Cell {
  title: string;
  text: string;
}

export interface ProblemRow {
  // kicker: small line above the title, e.g. who it affects ("Retail & e-commerce"); risk: red-labelled line under a rule
  problem: Cell & { kicker?: { icon?: string; text: string }; risk?: { label: string; text: string } };
  solution: Omit<Cell, "title"> & { title?: string }; // a solution can be text only
}

export interface ProblemsDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  problemLabel: string;
  solutionLabel: string;
  data: ProblemRow[];
}

interface Props {
  data: ProblemsDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  children?: React.ReactNode; // extra content under the grid, e.g. a call-to-action band
}

const cell = "grid min-w-0 gap-2 rounded-2xl border border-[#efefef] p-4 lg:px-6 lg:py-[22px]";
const label = "text-[16px] font-medium uppercase tracking-[0.08em]";

export default function ProblemSolution({ data, variant, subtitleClass, children }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-3">
          {data.data.map((row, i) => (
            <div key={i} className="grid gap-3 lg:grid-cols-2">
              <div className={`${cell} bg-[#fafafd]`}>
                <span className={`${label} text-colorred`}>{data.problemLabel}</span>
                {row.problem.kicker && (
                  <span className="flex items-center gap-2 text-[15px] text-paragraph">
                    {row.problem.kicker.icon && (
                      <span className="grid size-7 place-items-center rounded-md bg-[#eef5ff] text-primary">
                        <LucideIcon name={row.problem.kicker.icon} className="size-4" strokeWidth={1.5} />
                      </span>
                    )}
                    {row.problem.kicker.text}
                  </span>
                )}
                <h3 className="text-[19px] font-medium leading-[1.4] tracking-[-0.03em] text-[#111]">
                  {row.problem.title}
                </h3>
                <p className="text-18 text-paragraph">{row.problem.text}</p>
                {row.problem.risk && (
                  <p className="mt-1 border-t border-[#e3e8f0] pt-3 text-16 text-paragraph">
                    <b className="block text-[14px] font-medium uppercase tracking-[0.06em] text-colorred">{row.problem.risk.label}</b>
                    {row.problem.risk.text}
                  </p>
                )}
              </div>

              <div className={`${cell} bg-[#fcfdf8]`}>
                <span className={`${label} text-[#0a7a1e]`}>{data.solutionLabel}</span>
                {row.solution.title && (
                  <h3 className="text-[19px] font-medium leading-[1.4] tracking-[-0.03em] text-[#111]">
                    {row.solution.title}
                  </h3>
                )}
                <p className="text-18 text-paragraph">{row.solution.text}</p>
              </div>
            </div>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}
