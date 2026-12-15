import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface CapabilitiesData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { icon: string; title: string; text: string }[];
  wide?: boolean; // two columns from 761px instead of 861px (partner page "cgrid four")
}

// Two columns of wide cards: icon on the left, title and text beside it
export default function Capabilities({ data, id }: { data: CapabilitiesData; id?: string }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className={`mt-52 grid gap-3 ${data.wide ? "min-[761px]:grid-cols-2" : "min-[861px]:grid-cols-2"}`}>
          {data.items.map((c) => (
            <article
              key={c.title}
              className="group grid grid-cols-[44px_1fr] items-center gap-x-3.5 gap-y-3 rounded-2xl border border-[#efefef] bg-[#fcfcfc] p-[20px] transition-colors duration-400 hover:border-[#c7d9fb] hover:bg-white min-[431px]:items-start min-[431px]:gap-[18px] min-[431px]:p-6"
            >
              <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <SvgIcon markup={c.icon} className="size-5 [stroke-width:1.8]" />
              </span>
              {/* Up to 430px the wrapper drops out: title sits beside the icon, text runs full width below */}
              <div className="contents min-[431px]:block">
                <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{c.title}</h3>
                <p className="col-span-2 text-16 !leading-[1.45] text-paragraph min-[431px]:mt-2">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
