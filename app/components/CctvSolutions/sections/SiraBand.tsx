import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";

export interface SiraBandData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  button: { text: string; href: string; shortText?: string };
}

// "SIRA regulated sites": short band pointing regulated sites to the SIRA page.
export default function SiraBand({ data }: { data: SiraBandData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionTag text={data.tag} />
        <div className="flex flex-col gap-6 pt-4 lg:flex-row lg:items-center lg:justify-between xl:pt-6.5">
          <HeadingTag text={data.heading} highlightLast={data.highlightLast} />
          <div className="shrink-0">
            <CustomButton text={data.button.text} shortText={data.button.shortText} href={data.button.href} hideUrl icon="ArrowRight" bgButton="bg-primary" dark />
          </div>
        </div>
        <p className="mt-4 max-w-[78ch] text-18 text-paragraph lg:mt-6.5">{data.subhead}</p>
      </div>
    </section>
  );
}
