import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { RackComparisonSectionData } from "../types";

function ComparisonList({
  title,
  items,
  color,
  after = false,
}: {
  title: string;
  items: string[];
  color: string;
  after?: boolean;
}) {
  return (
    <div className={after ? "overflow-hidden rounded-2xl bg-white" : "lg:px-6"}>
      <h3 className="px-4 py-6 text-18-medium text-paragraph">{title}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 border-t border-[#D3D3D3] px-4 py-6 text-[clamp(16px,0.97vw,18px)] leading-[26px] text-paragraph"
          >
            <span aria-hidden="true" className="size-[10px] shrink-0" style={{ backgroundColor: color }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RackComparison({ data }: { data: RackComparisonSectionData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitleBorder" subtitleClass="max-w-[100ch]" />
        <div className="mt-52 grid gap-4 rounded-[clamp(20px,1.75vw,32px)] bg-[#f9f9f9] p-[clamp(16px,1.3vw,24px)] xl:grid-cols-2 xl:gap-[30px]">
          <ComparisonList title="Before" items={data.before} color="#DD0505" />
          <ComparisonList title="After" items={data.after} color="#0FBC5F" after />
        </div>
      </div>
    </section>
  );
}
