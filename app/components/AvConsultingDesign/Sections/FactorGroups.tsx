import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface FactorGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  groups: { label: string; items: { title: string; text: string }[] }[];
  note?: { title?: string; text: string; button?: { text: string; href: string } }; // tinted band under the columns (AV installation page)
}

interface Props {
  data: FactorGroupsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Design factors in columns: a group label chip, then each factor's title and one line
export default function FactorGroups({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {data.groups.map((g) => (
            <div key={g.label} className="flex min-w-0 flex-col gap-4 lg:gap-5 rounded-2xl bg-linear-to-b from-white to-[#fafafa] p-4">
              <span className="self-start rounded-sm bg-[#eef5ff] px-2 py-1 text-[15px] text-primary">{g.label}</span>
              {g.items.map((it) => (
                <div key={it.title} className="grid gap-3 lg:gap-5 lg:mt-5.5">
                  <h3 className="text-24-medium   tracking-[-0.02em] text-primary">{it.title}</h3>
                  <p className="text-18 text-paragraph">{it.text}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {data.note && (
          <div className="mt-52 flex flex-col items-start gap-5 rounded-2xl bg-bgF5F9FC p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="grid max-w-[80ch] gap-3">
              {data.note.title && <h3 className="text-24 font-normal tracking-[-0.02em] text-primary">{data.note.title}</h3>}
              <p className="text-18 text-paragraph">{data.note.text}</p>
            </div>
            {data.note.button && (
              <CustomButton text={data.note.button.text} icon="ArrowRight" bgButton="bg-primary" dark href={data.note.button.href} className="shrink-0" />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
