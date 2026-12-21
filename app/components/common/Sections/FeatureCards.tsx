/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface FeatureCard {
  image: string;
  alt: string;
  title: string;
  text: string;
}

export interface FeatureDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead?: string;
  columns?: 2 | 3 | 4; // cards per row on wide screens, default 2 (4: two per row up to 2xl, four from 2xl)
  data: FeatureCard[];
  strip?: { title: string; text: string }; // optional band under the cards: title beside its text (stacked on mobile)
}

interface Props {
  data: FeatureDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function FeatureCards({ data, variant, subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className={`mt-52 grid gap-3 md:grid-cols-2 ${data.columns === 3 ? "xl:grid-cols-3" : data.columns === 4 ? "2xl:grid-cols-4" : ""}`}>
          {data.data.map((f, i) => (
            <article
              key={i}
              className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white"
            >
              <img src={f.image} alt={f.alt} loading="lazy" className="aspect-[785/460] w-full object-cover" />
              {f.text && (
                <div className="grid gap-2 px-6 pb-6 pt-5">
                  <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{f.title}</h3>
                  <p className="text-16 text-paragraph">{f.text}</p>
                </div>
              )}
            </article>
          ))}
        </div>
        {data.strip && (
          <div className="mt-3 flex flex-col items-start gap-2 rounded-[14px] bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-7 py-5 md:flex-row md:items-center md:gap-7">
            <h3 className="flex-none text-[19px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{data.strip.title}</h3>
            <p className="text-[15px] leading-[1.65] text-paragraph">{data.strip.text}</p>
          </div>
        )}
      </div>
    </section>
  );
}
