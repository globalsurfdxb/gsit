import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface DayTimelineData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  steps: { time: string; title: string; text: string }[]; // time: when it happens, e.g. "People walk in"
}

interface Props {
  data: DayTimelineData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Vertical timeline: a dot per moment on a line, the moment's label on the left and what happens on the right
export default function DayTimeline({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <ol className="ml-2 mt-52 grid list-none border-l-2 border-[#c7d9fb] p-0">
          {data.steps.map((s, i) => {
            const end = i === data.steps.length - 1;
            return (
              <li key={s.title} className={`relative grid gap-x-8 gap-y-1.5 pl-[26px] md:grid-cols-[220px_1fr] ${end ? "" : "pb-[26px]"}`}>
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-1.5 size-3 rounded-full border-2 border-primary ${end ? "bg-primary" : "bg-white"}`}
                />
                <span className="pt-0.5 text-[13px] font-medium uppercase tracking-[0.06em] text-primary">{s.time}</span>
                <div>
                  <h3 className="text-[18px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{s.title}</h3>
                  <p className="mt-0.5 max-w-[70ch] text-[15px] text-paragraph">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
