import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import CustomButton from "@/app/components/common/CustomButton";

export interface WhyStatsGridData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  stats?: { value: string; label: string }[]; // headline figures in a tinted strip under the copy
  button?: { text: string; href: string }; // button under the copy
  items: { icon: string; title: string; text: string }[]; // icon: a lucide-react icon name; two per row
  dividers?: boolean; // a rule between the rows of items
}

interface Props {
  data: WhyStatsGridData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Copy (with optional figures strip and button) on the left, icon points in a 2×2 grid on the right
// (e.g. "Why choose GS IT" and "What affects structured cabling cost" on the structured cabling page)
export default function WhyStatsGrid({ data, variant = "subtitle", subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
          {data.stats && data.stats.length > 0 && (
            <div className="mt-8 grid gap-5 rounded-2xl bg-linear-to-b from-[#eef2fc] to-[#f7f9fe] px-6 py-5 shadow-[0_12px_28px_-14px_rgba(17,74,159,0.25)] sm:grid-cols-3 sm:gap-0 lg:mt-10 lg:px-[30px]">
              {data.stats.map((s, i, all) => (
                <div key={s.label} className={`min-w-0 ${i > 0 ? "border-t border-[#d5e1f5] pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0" : ""} ${i < all.length - 1 ? "sm:pr-6" : ""}`}>
                  <p className="text-[clamp(32px,3vw,44px)] leading-[1.1] tracking-[-0.03em] text-primary">{s.value}</p>
                  <p className="mt-2 text-16 text-paragraph lg:text-18">{s.label}</p>
                </div>
              ))}
            </div>
          )}
          {data.button && (
            <div className="mt-8 lg:mt-10">
              <CustomButton text={data.button.text} icon="ArrowRight" bgButton="bg-primary" dark href={data.button.href} />
            </div>
          )}
        </div>

        <div className={`grid sm:grid-cols-2 ${data.dividers ? "" : "gap-x-10 gap-y-12 lg:gap-y-16"}`}>
          {data.items.map((item) => (
            <div
              key={item.title}
              className={`flex min-w-0 flex-col ${
                data.dividers
                  ? "border-b border-[#d3d3d3] py-8 first:pt-0 last:border-b-0 sm:odd:pr-10 sm:even:pl-10 sm:[&:nth-child(-n+2)]:pt-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                  : ""
              }`}
            >
              <span className="grid size-[58px] place-items-center rounded-lg bg-[#eef5ff] text-primary">
                <LucideIcon name={item.icon} className="size-7" strokeWidth={1} />
              </span>
              <h3 className="mt-10 text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-primary lg:text-24">{item.title}</h3>
              <p className="mt-4 text-16 leading-[1.625] text-paragraph lg:text-18">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
