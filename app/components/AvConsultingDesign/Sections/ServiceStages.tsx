import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface ServiceStagesData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  stages: {
    label: string; // chip, e.g. "Assess"
    title: string; // e.g. "Understand the starting point"
    services: { title: string; text: string }[];
    button: { text: string; href: string };
  }[];
}

interface Props {
  data: ServiceStagesData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  id?: string;
  hideUrls?: boolean; // same-page button targets ("#…") as buttons, so no address shows on hover (see CustomButton)
}

// Services grouped by project stage: a column per stage with its services and an enquiry button at the bottom
export default function ServiceStages({ data, variant, subtitleClass, id, hideUrls = false }: Props) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-6 lg:grid-cols-3 lg:gap-10">
          {data.stages.map((s) => (
            <div key={s.label} className="flex min-w-0 flex-col rounded-2xl bg-linear-to-b from-white to-[#fafafa] p-4">
              <span className="self-start uppercase rounded-sm bg-[#eef5ff] px-2 py-1 text-[15px] text-primary">{s.label}</span>
              <h3 className="mt-3 border-b border-[#e3e3e3] pb-4 text-[22px] font-normal leading-[1.3] tracking-[-0.02em] text-primary">{s.title}</h3>
              <div className="mt-9 mb-10 grid content-start gap-7">
                {s.services.map((it) => (
                  <div key={it.title} className="grid gap-2.5">
                    <h4 className="text-24-mediuml   text-primary">{it.title}</h4>
                    <p className="text-18 text-paragraph">{it.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto">
                <CustomButton text={s.button.text} icon="ArrowRight" bgButton="bg-white" dark={false} href={s.button.href} className="md:!w-full" hideUrl={hideUrls} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
