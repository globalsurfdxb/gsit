import SectionHeader from "@/app/components/common/Heading/SectionHeader";

interface Cell {
  title: string;
  description: string;
}

export interface ProblemSolutionData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  headers: { problem: string; solution: string };
  rows: { problem: Cell; solution: Cell }[];
}

const problemColor = "text-[#D10000]";
const solutionColor = "text-[#1B7F2A]";

// "What we fix": two-column table of common CCTV problems and how we solve each.
// Desktop shows a header row; on mobile each cell carries its own small label instead.
export default function ProblemSolution({ data }: { data: ProblemSolutionData }) {
  const { headers } = data;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} subtitleClass="max-w-[58ch]" />

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E5E5] lg:mt-12 2xl:mt-14">
          <div className="hidden grid-cols-2 border-b border-[#E5E5E5] text-center text-16 md:grid">
            <p className={`border-r border-[#E5E5E5] px-4 py-4 ${problemColor}`}>{headers.problem}</p>
            <p className={`px-4 py-4 ${solutionColor}`}>{headers.solution}</p>
          </div>

          {data.rows.map((row, i) => (
            <div
              key={row.problem.title}
              className={`grid grid-cols-1 md:grid-cols-2 ${i > 0 ? "border-t border-[#E5E5E5]" : ""}`}
            >
              <div className="border-b border-[#E5E5E5] p-4 md:border-r md:border-b-0 lg:px-5 lg:py-6">
                <p className={`mb-2 text-16 md:hidden ${problemColor}`}>{headers.problem}</p>
                <h3 className="text-24 tracking-[-3%] text-[#333]">{row.problem.title}</h3>
                <p className="mt-2 text-16 text-paragraphlte lg:mt-3">{row.problem.description}</p>
              </div>
              <div className="bg-[#F8FDF6] p-4 lg:px-5 lg:py-6">
                <p className={`mb-2 text-16 md:hidden ${solutionColor}`}>{headers.solution}</p>
                <h3 className="text-24 tracking-[-3%] text-[#333]">{row.solution.title}</h3>
                <p className="mt-2 text-16 text-paragraph lg:mt-3">{row.solution.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
