/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface WhyCertifiedData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  points: { title: string; kicker: string; text: string }[];
  certs: { title: string; text: string; logos: { src: string; alt: string }[] };
}

interface Props {
  data: WhyCertifiedData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Why GS IT: three reasons, then a tinted panel of certification and partner badges
export default function WhyCertified({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-8 md:gap-10 md:grid-cols-3 lg:gap-14">
          {data.points.map((p) => (
            <div key={p.title} className="min-w-0">
              <h3 className="text-24 font-normal leading-[1.3] tracking-[-0.02em] text-primary">{p.title}</h3>
              <p className="mt-3 lg:mt-5 text-18 text-primary">{p.kicker}</p>
              <p className="mt-1 lg:mt-4 text-18 text-paragraph">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-52 rounded-2xl bg-bgF5F9FC p-4 lg:p-6">
          <h3 className="text-24 font-normal leading-[1.3] tracking-[-0.02em] text-primary">{data.certs.title}</h3>
          <p className="mt-4 text-18 text-paragraph">{data.certs.text}</p>
          <ul className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {data.certs.logos.map((l) => (
              <li key={l.src} className="flex justify-center">
                <img src={l.src} alt={l.alt} loading="lazy" className="h-[66px] w-auto max-w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
