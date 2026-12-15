import Image from "next/image";
import type { CSSProperties } from "react";
import HeadingTag from "@/app/components/common/HeadingTag";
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

/*
 * Team grid, taken from Figma (frame 898:12255). The design is 620.183px wide:
 * 4 columns of 139px square tiles, 21.394px column gap, 16.046px row gap.
 * Every size is expressed in cqw (percent of the grid's own width) so the
 * composition scales as one piece at every breakpoint:
 *   21.394 / 620.183 = 3.4496cqw    16.046 / 620.183 = 2.5873cqw
 *   45 / 620.183     = 7.2559cqw (top and bottom fades)
 */

// Grid pattern behind each cut-out photo: a 529.893 x 240.266 SVG placed at
// (-11.9, -95.75) inside the 139px tile. background-position % =
// offset / (tile - image): -11.9 / -390.893 and -95.75 / -101.266.
const tileGridStyle: CSSProperties = {
  backgroundImage: "url(/assets/images/about/team/grid.svg)",
  backgroundRepeat: "no-repeat",
  backgroundSize: "381.218% 172.853%",
  backgroundPosition: "3.044% 94.553%",
};

// Blue glass overlay: the gradient tints the lower half of the tile. The blur
// sits on its own layer, masked by the same gradient, so faces stay sharp and
// shirts soften towards the bottom. Figma's 4.594 blur ~= CSS blur(2.3px).
const tileTintStyle: CSSProperties = {
  backgroundImage:
    "linear-gradient(181.1deg, rgba(17,74,159,0) 37.634%, rgba(17,74,159,0.4) 86.851%, rgba(17,74,159,0.4) 99.067%)",
};
const tileBlurStyle: CSSProperties = {
  maskImage: "linear-gradient(181.1deg, transparent 37.634%, #000 86.851%)",
  WebkitMaskImage: "linear-gradient(181.1deg, transparent 37.634%, #000 86.851%)",
};

export default function AboutIntro({ data }: AboutIntroProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,942fr)_minmax(0,620fr)] items-center gap-10 3xl:gap-[57.82px]">
          {/* Content */}
          <div>
            <div className="flex gap-2">
              <span className="min-w-2.5 min-h-2.5 w-2.5 h-2.5 bg-primary relative top-2" aria-hidden="true" />
              <span className="text-paragraph text-[12px] leading-[2.167] md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445] md:text-18 uppercase">
                {data.tag}
              </span>
            </div>
            <div className="pt-4 xl:pt-6.5">
              <HeadingTag as="h1" highlightLast={data.highlightLast} text={data.heading} />
            </div>
            <p className="text-24 mt-4 lg:mt-6 text-paragraphlte tracking-[-3%] 3xl:leading-[32px]">
              {data.subhead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {data.services.map((service) => (
                  <li key={service} className="text-18-medium text-primary">
                    {service}
                  </li>
                ))}
              </ul>

              <span className="hidden sm:block w-px self-stretch bg-[#D3D3D3]" aria-hidden="true" />

              <p className="flex items-center gap-2 text-16 leading-4 font-semibold capitalize text-primary">
                <LucideIcon name={data.badge.icon} className="w-6 h-6 shrink-0" strokeWidth={1.5} />
                {data.badge.text}
              </p>
            </div>

            <div className="mt-52 flex flex-col sm:flex-row">
              <CustomButton {...data.button} />
            </div>
          </div>

          {/* Team grid */}
          <div className="@container relative w-full max-w-[620px] mx-auto lg:max-w-none" role="img" aria-label="The GS IT team">
            <div className="grid grid-cols-4 gap-x-[3.4496cqw] gap-y-[2.5873cqw]">
              {data.team.map((src, i) => (
                <div key={src} className="relative aspect-square overflow-hidden" style={tileGridStyle}>
                  <Image
                    src={src}
                    alt=""
                    fill
                    priority={i < 4}
                    sizes="(min-width: 1715px) 139px, (min-width: 1024px) 10vw, 25vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 backdrop-blur-[2.3px]" style={tileBlurStyle} aria-hidden="true" />
                  <div className="pointer-events-none absolute inset-0" style={tileTintStyle} aria-hidden="true" />
                </div>
              ))}
            </div>

            {/* soft blurred fades across the top and bottom edges of the grid */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[7.2559cqw] bg-linear-to-t from-white/0 to-white backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,#000,transparent)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 -bottom-[0.806cqw] h-[7.2559cqw] bg-linear-to-b from-white/0 to-white backdrop-blur-[2px] [mask-image:linear-gradient(to_top,#000,transparent)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
