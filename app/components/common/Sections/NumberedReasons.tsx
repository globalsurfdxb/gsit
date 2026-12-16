import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface NumberedReasonsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  button?: { text: string; href: string };
  items: { title: string; text: string }[]; // numbered 01, 02... in order; an even count keeps the grid lines tidy
}

interface Props {
  data: NumberedReasonsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Copy and a button on the left; numbered reasons in a two-column grid on the right, separated by thin rules
// (e.g. "When to upgrade your cabling" on the structured cabling page)
export default function NumberedReasons({ data, variant = "subtitle", subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div className="min-w-0 lg:sticky top-5">
          <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
          {data.button && (
            <div className="mt-8 lg:mt-10">
              <CustomButton text={data.button.text} icon="ArrowRight" bgButton="bg-primary" dark href={data.button.href} />
            </div>
          )}
        </div>

        <ol className="grid sm:grid-cols-2">
          {data.items.map((item, i) => (
            <li
              key={item.title}
              className="flex min-w-0 flex-col gap-4 border-b border-[#d3d3d3] py-7 last:border-b-0 sm:px-6 sm:even:border-l sm:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <span aria-hidden="true" className="text-[22px] leading-none text-[#b4cdf3]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-primary lg:text-24">{item.title}</h3>
              <p className="text-16 leading-[1.625] text-paragraphlte lg:text-18">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
