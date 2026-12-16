import Image from "next/image"; 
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

// behind each cut-out photo: plain white (the blue comes from the overlay)
const tileStyle = { backgroundColor: "#ffffff" };

// over each photo: transparent at the top, brand blue at the bottom, with a glass blur that
// starts where the colour does, so faces stay sharp
const overlayStyle = {
  // background:
  //   "linear-gradient(181.09deg, rgba(17, 74, 159, 0) 37.63%, rgba(17, 74, 159, 0.4) 86.85%, rgba(17, 74, 159, 0.4) 99.07%)",
  // backdropFilter: "blur(9.188385009765625px)",
  // WebkitBackdropFilter: "blur(9.188385009765625px)",
  // maskImage: "linear-gradient(to bottom, transparent 37.63%, #000 70%)",
  // WebkitMaskImage: "linear-gradient(to bottom, transparent 37.63%, #000 70%)",

  background: "linear-gradient(180deg, rgb(139 166 208 / 26%) 26%, rgb(17 74 159 / 23%) 79.85%, rgb(139 166 208 / 90%) 99.07%)",
   
    maskImage: "linear-gradient(transparent 37.63%, rgb(0, 0, 0) 70%)",
    bottom: 0,
    height: '100%',
    width: '100%',
    left: 0,

};
const overlayBlur = { 

   backdropFilter: "blur(2.18839px)",
    maskImage: "linear-gradient(transparent 37.63%, rgb(0, 0, 0) 70%)",
    bottom: 0,
    height: '48%',
    width: '100%',
    left: 0,

};
const gridblueStyle = {
  backgroundImage: [
    "url('/assets/images/icons/grid-bg.svg')"
  ].join(","),
  // backgroundRepeat: "repeat",
  backgroundPosition: "center",
  backgroundSize: "auto",  
  };
// faint blue grid, only in the white upper part of the tile
const gridStyle = {
  // backgroundImage: [
  //   "url('/assets/images/icons/grid-bg.svg')"
  // ].join(","),
  // backgroundRepeat: "repeat",
  backgroundPosition: "center",
  backgroundSize: "auto", 
  background: "linear-gradient(180deg, rgba(17, 74, 159, 0) 37.63%, rgb(17 74 159 / 24%) 80.85%, rgb(17 74 159 / 0%) 95.07%)",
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
            <div className="">
              <div className="flex  gap-2">
                <span className="min-w-2.5 min-h-2.5 w-2.5 h-2.5 bg-primary relative top-2 "></span>
                <span className="text-paragraph text-[12px] leading-[2.167] md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445] md:text-18 uppercase">
                  {data.tag}</span>
                  </div>
                  <div className="pt-4 xl:pt-6.5 flex flex-col lg:flex-row justify-between items-baseline lg:items-center">
                    <HeadingTag
                              as={'h1'}
                              highlightLast={data.highlightLast} 
                              text={data.heading} 
                            />
                    </div>
                    <p className="text-paragraph text-24   mt-4 lg:mt-6 !text-paragraphlte   3xl:!leading-[32px] cms-maxw undefined" >
                      {data.subhead}
                      </p>
               </div>
            <div className="mt-6  flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {data.services.map((service) => (
                  <li key={service} className="text-16 font-medium text-primary">
                    {service}
                  </li>
                ))}
              </ul>

              <span className="hidden sm:block w-px h-8 bg-[#D3D3D3]" aria-hidden="true" />

              <p className="flex items-center gap-2.5 text-16 font-medium text-primary">
                <LucideIcon name={data.badge.icon} className="w-6 h-6 shrink-0" strokeWidth={1} />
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
                <div key={src} className="relative aspect-[139/137] overflow-hidden" style={tileStyle}>
                  {/* <div className="pointer-events-none absolute  w-full h-full " style={gridStyle} aria-hidden="true" /> */}
                  <div className="pointer-events-none absolute w-full h-full" style={gridblueStyle} aria-hidden="true" />
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 140px, (min-width: 640px) 25vw, 33vw"
                    className="object-cover object-bottom"
                  />
                  <div className="pointer-events-none absolute " style={overlayStyle} aria-hidden="true" />
                  <div className="pointer-events-none absolute " style={overlayBlur} aria-hidden="true" />
                </div>
              ))}
            </div>

            {/* soft fades on the top and bottom edges */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[9%] bg-linear-to-b from-white to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[11%] bg-linear-to-t from-white via-white/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}