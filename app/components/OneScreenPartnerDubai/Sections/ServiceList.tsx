import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface ServiceListData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: { icon: string; title: string; description: string }[];
}

// "How We Run OneScreen Projects": two columns of divider rows, icon on the left, title and text beside it
export default function ServiceList({ data, id }: { data: ServiceListData; id?: string }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52 grid border-t border-[#e8e8e8] md:grid-cols-2 md:gap-x-12">
          {data.data.map((s) => (
            <div key={s.title} className="grid grid-cols-[44px_minmax(0,1fr)] gap-[18px] border-b border-[#e8e8e8] py-[22px]">
              <span className="grid size-10 place-items-center rounded-lg bg-[#eef4fd] text-primary">
                <SvgIcon markup={s.icon} className="size-5 [stroke-width:1.8]" />
              </span>
              <div>
                <h3 className="mb-1.5 text-[19px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{s.title}</h3>
                <p className="text-[14.5px] leading-[1.6] text-paragraph">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
