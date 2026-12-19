import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface ProcessOutputsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  outputLabel: string; // e.g. "Output"
  steps: { title: string; text: string; output: string }[];
  // Tinted band under the steps. An optional inline link replaces "{link}" in the text.
  note?: { text: string; link?: { text: string; href: string }; button?: { text: string; href: string; shortText?: string } }; // shortText: shown instead when the text would wrap
}

interface Props {
  data: ProcessOutputsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Numbered process steps, each ending with the output the client reviews
export default function ProcessOutputs({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <ol className="mt-52 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {data.steps.map((s, i) => (
            <li key={s.title} className="flex min-w-0 flex-col">
              <span aria-hidden="true" className="text-[clamp(44px,3.4vw,64px)] font-medium leading-none tracking-[-0.02em] text-[#dbe6f2]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-24 font-normal leading-[1.3] tracking-[-0.02em] text-primary">{s.title}</h3>
              <p className="mt-4 mb-4 text-18 text-paragraph/60">{s.text}</p>
              <div className="mt-auto border-t border-[#d3d3d3] pt-4">
                <p className="text-[17px] uppercase text-primary">{data.outputLabel}</p>
                <p className="mt-1.5 text-[17px] font-medium text-primary">{s.output}</p>
              </div>
            </li>
          ))}
        </ol>

        {data.note && (
          <div className="mt-52 flex flex-col items-start gap-5 rounded-2xl bg-bgF5F9FC p-4 md:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <p className="max-w-[80ch] text-18 text-paragraph">
              {data.note.link && data.note.text.includes("{link}") ? (
                <>
                  {data.note.text.split("{link}")[0]}
                  <Link href={data.note.link.href} className="text-[#111] underline underline-offset-2 hover:text-primary">
                    {data.note.link.text}
                  </Link>
                  {data.note.text.split("{link}")[1]}
                </>
              ) : (
                data.note.text
              )}
            </p>
            {data.note.button && (
              <CustomButton text={data.note.button.text} shortText={data.note.button.shortText} icon="ArrowRight" bgButton="bg-primary" dark href={data.note.button.href} className="shrink-0" />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
