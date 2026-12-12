import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface AboutIntroData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  services: string[];
  badge: { icon: string; text: string };
  button: {
    text: string;
    icon: string;
    bgButton: string;
    dark: boolean;
    href: string;
    hoverScroll?: boolean;
  };
  team: string[];
}

interface AboutIntroProps {
  data: AboutIntroData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// faint blue grid over a white-to-blue fade, behind each cut-out photo
const tileStyle = {
  backgroundImage: [
    "linear-gradient(to right, #114a9f0d 1px, transparent 1px)",
    "linear-gradient(to bottom, #114a9f0d 1px, transparent 1px)",
    "linear-gradient(to bottom, #ffffff 30%, #a3b9da 100%)",
  ].join(","),
  backgroundSize: "14px 14px, 14px 14px, 100% 100%",
};

export default function AboutIntro({
  data,
  variant = "subtitleBorder",
  subtitleClass = "max-w-[940px] !text-paragraphlte 3xl:!text-[22px] 3xl:!leading-[32px]",
}: AboutIntroProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-10 3xl:gap-[57.82px]">
          {/* Content */}
          <div>
            <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

            <div className="mt-6 lg:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {data.services.map((service) => (
                  <li key={service} className="text-16 font-medium text-primary">
                    {service}
                  </li>
                ))}
              </ul>

              <span className="hidden sm:block w-px h-8 bg-[#D3D3D3]" aria-hidden="true" />

              <p className="flex items-center gap-2.5 text-16 font-semibold text-primary">
                <LucideIcon name={data.badge.icon} className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                {data.badge.text}
              </p>
            </div>

            <div className="mt-52 flex flex-col sm:flex-row">
              <CustomButton {...data.button} />
            </div>
          </div>

          {/* Team collage */}
          <div className="relative" role="img" aria-label="The GS IT team">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 lg:gap-3 3xl:gap-x-5 3xl:gap-y-4">
              {data.team.map((src) => (
                <div key={src} className="relative aspect-[139/135] overflow-hidden" style={tileStyle}>
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 140px, (min-width: 640px) 25vw, 33vw"
                    className="object-cover object-bottom"
                  />
                  {/* glass effect: blurs the photo, fading out towards the top */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-linear-to-t from-white/50 to-white/0 backdrop-blur-[2px] [mask-image:linear-gradient(to_top,#000_45%,transparent)]"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>

            {/* soft fades on the top and bottom edges */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[9%] bg-linear-to-b from-[#f3f3f3] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[11%] bg-linear-to-t from-white via-white/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}