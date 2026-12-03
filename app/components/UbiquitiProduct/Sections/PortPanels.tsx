import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface PortPanelsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  image?: { src: string; alt: string; width: number; height: number }; // labelled front and rear panel photo
  cards: { icon: string; title: string; text: string }[]; // icon: inner SVG markup
}

interface Props {
  data: PortPanelsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// "Front & Rear Panels" on Ubiquiti switch pages: the labelled panel photo with a card per port group
export default function PortPanels({ data, variant = "defaultBorder", subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        <div className={`mt-52 grid items-center gap-6 lg:gap-10 ${data.image ? "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" : ""}`}>
          {data.image && (
            <figure className="overflow-hidden rounded-2xl bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-4 lg:p-6">
              <Image
                src={data.image.src}
                alt={data.image.alt}
                width={data.image.width}
                height={data.image.height}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full"
              />
            </figure>
          )}
          <div className={`grid gap-3 ${data.image ? "" : "md:grid-cols-2 xl:grid-cols-4"}`}>
            {data.cards.map((c) => (
              <div key={c.title} className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 rounded-2xl border border-[#e5e5e5] bg-white p-4 lg:p-5">
                <span className="grid size-11 place-items-center rounded-lg bg-[#eef5ff] text-primary">
                  <SvgIcon markup={c.icon} className="size-5.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[19px] font-medium leading-[1.3] tracking-[-2%] text-[#1a1a1a]">{c.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-paragraph lg:text-16">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
