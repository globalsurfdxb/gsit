import Image from "next/image";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface CableReferenceRow {
  image: string;
  imageAlt: string;
  signal: string;
  cabling: string;
  limits: string;
}

interface CablingReferenceTableData {
  header: SectionHeaderData;
  columns: readonly string[];
  rows: readonly CableReferenceRow[];
  note: { title: string; description: string };
}

function CableThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="relative block h-[120px] w-[154px] shrink-0 overflow-hidden">
      <Image src={src} alt={alt} fill sizes="154px" className="object-cover" />
    </span>
  );
}

export default function CablingReferenceTable({ data }: { data: CablingReferenceTableData }) {
  const [signalCol, cablingCol, limitsCol] = data.columns;

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[555px]" />

        {/* Tablet & desktop: table */}
        <div className="mt-52 hidden overflow-hidden rounded-2xl border border-[#D3D3D3] md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[24.5%]" />
              <col className="w-[37.7%]" />
              <col />
            </colgroup>
            <thead>
              <tr className="border-b border-[#D3D3D3] bg-[#F5F9FC]">
                <th scope="col" className="text-18-medium px-4 py-6 font-medium text-paragraph">{signalCol}</th>
                <th scope="col" className="text-18-medium px-4 py-6 font-medium text-paragraph">{cablingCol}</th>
                <th scope="col" className="text-18-medium px-4 py-6 font-medium text-primary">{limitsCol}</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.signal} className="border-b border-[#D3D3D3] align-top last:border-0">
                  <th scope="row" className="px-4 py-6 text-left font-medium">
                    <span className="flex flex-col gap-2">
                      <CableThumb src={row.image} alt={row.imageAlt} />
                      <span className="text-18-medium text-paragraph">{row.signal}</span>
                    </span>
                  </th>
                  <td className="text-18-medium px-4 py-6 text-paragraph">{row.cabling}</td>
                  <td className="text-18-medium px-4 py-6 text-primary">{row.limits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: one card per signal */}
        <div className="mt-52 flex flex-col gap-4 md:hidden">
          {data.rows.map((row) => (
            <article key={row.signal} className="overflow-hidden rounded-2xl border border-[#D3D3D3]">
              <div className="flex items-center gap-4 border-b border-[#D3D3D3] bg-[#F5F9FC] p-4">
                <span className="relative block h-[78px] w-[100px] shrink-0 overflow-hidden">
                  <Image src={row.image} alt={row.imageAlt} fill sizes="100px" className="object-cover" />
                </span>
                <h3 className="text-18-medium text-paragraph">{row.signal}</h3>
              </div>
              <dl className="flex flex-col gap-4 p-4">
                <div>
                  <dt className="text-[14px] font-medium uppercase tracking-[0.04em] text-[#A9A9A9]">{cablingCol}</dt>
                  <dd className="text-18-medium mt-1 text-paragraph">{row.cabling}</dd>
                </div>
                <div>
                  <dt className="text-[14px] font-medium uppercase tracking-[0.04em] text-primary">{limitsCol}</dt>
                  <dd className="text-18-medium mt-1 text-primary">{row.limits}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <aside className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#F5F9FC] p-5 md:mt-8 md:p-6">
          <h3 className="text-24-medium text-primary">{data.note.title}</h3>
          <p className="text-18 text-paragraph">{data.note.description}</p>
        </aside>
      </div>
    </section>
  );
}
