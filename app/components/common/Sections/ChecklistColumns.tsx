import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ChecklistColumnsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead?: string;
  columns: { title: string; items: string[] }[];
}

interface Props {
  data: ChecklistColumnsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Side-by-side checklists in white cards on a light panel, each line separated by a rule
// (e.g. "New Site Readiness & Go-Live Checks" on the IT relocation page)
export default function ChecklistColumns({ data, variant = "subtitleBorder", subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-4 rounded-2xl bg-[#F5F9FC] p-3 md:grid-cols-2 lg:gap-6 lg:p-4">
          {data.columns.map((col) => (
            <div key={col.title} className="min-w-0 rounded-xl bg-white px-4 py-2 lg:px-6">
              <h3 className="border-b border-[#D3D3D3] py-4 text-18 font-medium text-paragraph lg:text-20">{col.title}</h3>
              <ul>
                {col.items.map((item) => (
                  <li key={item} className="border-b border-[#EBEBEB] py-4 text-16 text-paragraph last:border-b-0 lg:text-18">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
