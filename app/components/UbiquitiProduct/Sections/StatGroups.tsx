import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface StatGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  groups: { label: string; stats: { value: string; label: string }[] }[]; // e.g. "Speed & Buffering": 460 Gbps switching capacity...
}

interface Props {
  data: StatGroupsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Full literal class strings so Tailwind picks them up
const cols: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-3 lg:grid-cols-5",
  6: "sm:grid-cols-3 lg:grid-cols-6",
};

// "Performance & Scale" on Ubiquiti switch pages: labelled rows of figure tiles
export default function StatGroups({ data, variant = "defaultBorder", subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-8 lg:gap-10">
          {data.groups.map((g, gi) => (
            <div key={g.label}>
              <h3 className="mb-4 text-18 font-medium text-[#1a1a1a] lg:text-20">{g.label}</h3>
              <div className={`grid gap-3 ${cols[g.stats.length] ?? cols[4]}`}>
                {g.stats.map((s) => (
                  <div
                    key={s.label}
                    className={`rounded-2xl p-4 lg:p-5 ${gi === 0 ? "bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]" : "border border-[#e5e5e5] bg-white"}`}
                  >
                    <b className="block text-[clamp(24px,1.2vw_+_12px,32px)] font-medium leading-[1.15] tracking-[-0.02em] text-primary">{s.value}</b>
                    <span className="mt-1.5 block text-14 text-paragraph lg:text-[15px]">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
