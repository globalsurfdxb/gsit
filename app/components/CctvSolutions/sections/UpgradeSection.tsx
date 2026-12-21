import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";

export interface UpgradeData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  button: { text: string; href: string; shortText?: string };
  steps: { title: string; description: string }[];
}

// "Already have CCTV?": upgrade pitch on the left, numbered audit / keep / replace steps on the right.
export default function UpgradeSection({ data }: { data: UpgradeData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 2xl:gap-16">
        <div>
          <SectionTag text={data.tag} />
          <div className="pt-4 xl:pt-6.5">
            <HeadingTag text={data.heading} highlightLast={data.highlightLast} />
          </div>
          <p className="mt-4 max-w-[64ch] text-18 text-paragraph lg:mt-6.5">{data.subhead}</p>
          <div className="mt-6 lg:mt-8">
            <CustomButton text={data.button.text} shortText={data.button.shortText} href={data.button.href} hideUrl icon="ArrowRight" bgButton="bg-white" />
          </div>
        </div>

        <ol className="flex flex-col gap-6 lg:gap-8">
          {data.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 lg:gap-x-6">
              <span className="text-[28px] font-light leading-none tracking-[-3%] text-[#BFD3F5] lg:text-[36px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-24 font-medium tracking-[-3%] text-primary">{s.title}</h3>
              <p className="col-start-2 mt-2 max-w-[60ch] text-18 text-paragraphlte lg:mt-4">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
