import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ServiceLevelsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  sla: {
    title: string;
    columns: [string, string, string]; // priority, remote response, onsite attendance
    rows: { priority: string; level: "high" | "medium" | "low"; text: string; remote: string; onsite: string }[];
    note?: string;
  };
  escalation: { title: string; levels: { code: string; title: string; text: string }[] };
}

interface Props {
  data: ServiceLevelsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

const CARD = "rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4 sm:p-6";
const LEVEL_COLOR = { high: "text-[#c41a1a]", medium: "text-[#a85a00]", low: "text-primary" };

// SLA by priority in a table, beside the escalation path
export default function ServiceLevels({ data, variant, subtitleClass }: Props) {
  const { sla, escalation } = data;
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className={CARD}>
            <h3 className="text-24 font-normal tracking-[-0.02em] text-primary">{sla.title}</h3>
            {/* Small screens: one block per priority, labels beside the values, so nothing is squeezed into three columns */}
            <ul className="mt-6 sm:hidden">
              {sla.rows.map((r) => (
                <li key={r.priority} className="border-b border-[#d3d3d3] py-5 first:pt-0">
                  <span className={`block text-18 ${LEVEL_COLOR[r.level]}`}>{r.priority}</span>
                  <span className="mt-2 block text-18 text-paragraph">{r.text}</span>
                  <dl className="mt-4 grid grid-cols-2 gap-4 text-18">
                    <div>
                      <dt className="text-paragraph/60">{sla.columns[1]}</dt>
                      <dd className="mt-1 text-primary">{r.remote}</dd>
                    </div>
                    <div>
                      <dt className="text-paragraph/60">{sla.columns[2]}</dt>
                      <dd className="mt-1 text-primary">{r.onsite}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="mt-6 hidden sm:block">
              <table className="w-full table-fixed border-collapse text-left text-18">
                <thead>
                  <tr className="border-b border-[#d3d3d3]">
                    {sla.columns.map((c) => (
                      <th key={c} scope="col" className="w-1/3 px-2 py-4 align-bottom font-normal text-[#111] first:pl-0 sm:px-6 sm:first:pl-6">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sla.rows.map((r) => (
                    <tr key={r.priority} className="border-b border-[#d3d3d3]">
                      <th scope="row" className="py-5 pl-0 pr-2 text-left align-top font-normal break-words sm:px-6">
                        <span className={`block ${LEVEL_COLOR[r.level]}`}>{r.priority}</span>
                        <span className="mt-3 block text-paragraph">{r.text}</span>
                      </th>
                      <td className="px-2 py-5 align-top text-primary sm:px-6">{r.remote}</td>
                      <td className="px-2 py-5 align-top text-primary sm:px-6">{r.onsite}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {sla.note && <p className="pt-6 text-18 sm:px-6 text-paragraph/60">{sla.note}</p>}
          </div>

          <div className={CARD}>
            <h3 className="text-24 font-normal tracking-[-0.02em] text-primary">{escalation.title}</h3>
            <ol className="mt-8 grid gap-8">
              {escalation.levels.map((l) => (
                <li key={l.code} className="flex flex-col md:flex-row md:items-center gap-4">
                  <span className="grid size-[58px] flex-none place-items-center rounded-lg bg-[#eef5ff] text-24 text-primary">{l.code}</span>
                  <span className="grid gap-1">
                    <span className="text-18 text-primary">{l.title}</span>
                    <span className="text-18 text-paragraph/60">{l.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
