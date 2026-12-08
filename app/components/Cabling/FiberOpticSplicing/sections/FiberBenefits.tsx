import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

interface FiberBenefitsData {
  header: SectionHeaderData;
  button: { text: string; href: string };
  items: readonly { number: string; title: string; description: string }[];
}

/** "Why Splice Your Fiber Professionally?" (Figma 314:11928) — copy + CTA left, 2×2 numbered cards right. */
export default function FiberBenefits({ data }: { data: FiberBenefitsData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-8 xl:grid-cols-2 xl:gap-[52px]">
        <div className="min-w-0">
          <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          <div className="mt-8">
            <CustomButton
              text={data.button.text}
              href={data.button.href}
              icon="/assets/images/icons/fullarrow.svg"
              bgButton="bg-primary"
              dark
            />
          </div>
        </div>

        <ul className="grid min-w-0 gap-y-6 sm:grid-cols-2 sm:gap-[30px]">
          {data.items.map((item) => (
            <li key={item.number} className="flex flex-col gap-6 sm:p-6">
              <span className="grid size-[58px] place-items-center rounded-lg bg-[#EEF5FF] text-24-medium text-primary">
                {item.number}
              </span>
              <div className="flex flex-col gap-4">
                <h3 className="text-24-medium text-primary">{item.title}</h3>
                <p className="text-18 text-[#A9A9A9]">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
