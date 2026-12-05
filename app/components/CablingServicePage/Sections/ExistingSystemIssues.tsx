import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

interface ExistingIssue {
  number: string;
  title: string;
  description: string;
}

interface ExistingSystemIssuesData {
  header: SectionHeaderData;
  items: readonly ExistingIssue[];
  buttons: readonly { text: string; href: string; style?: "primary" | "secondary" }[];
}

export default function ExistingSystemIssues({ data }: { data: ExistingSystemIssuesData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-start gap-52 xl:grid-cols-2">
        <div className="lg:sticky lg:top-10">
          <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-full" />
          {data.buttons.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-4 lg:mt-8">
              {data.buttons.map((button) => {
                const primary = button.style !== "secondary";
                return (
                  <CustomButton
                    key={button.text}
                    text={button.text}
                    href={button.href}
                    icon="/assets/images/icons/fullarrow.svg"
                    bgButton={primary ? "bg-primary" : "bg-white"}
                    dark={primary}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Each card spans 3 subgrid rows so numbers, titles and descriptions line up across a row. */}
        <div className="grid gap-x-[30px] gap-y-4 sm:grid-cols-2 lg:gap-y-[30px]">
          {data.items.map((item) => (
            <article key={item.number} className="row-span-3 grid min-w-0 grid-rows-subgrid gap-0 py-4 sm:p-6">
              <span className="grid size-[58px] place-items-center rounded-lg bg-[#EEF5FF] text-24-medium text-primary">
                {item.number}
              </span>
              <h3 className="text-24-medium mt-5 text-primary lg:mt-6">{item.title}</h3>
              <p className="text-18 mt-3 text-[#A9A9A9] lg:mt-4">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
