import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LogoSlider from "@/app/components/common/LogoSlider";

export interface ClientStat {
  value: string;
  label: string;
  icon?: string; // image path, e.g. the Google logo
}

export interface ClientLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ClientsData {
  tag: string;
  heading: string;
  highlightLast: number;
  stats: ClientStat[];
  logos: ClientLogo[];
}

interface ClientsSectionProps {
  data: ClientsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
}

export default function ClientsSection({ data, variant = "subtitle" }: ClientsSectionProps) {
  return (
    <section className="bg-white py-82 rounded-2xl 3xl:pb-[117px]">
      <div className="container">
        <SectionHeader data={data} variant={variant} />

        <div className="mt-52 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6 xl:gap-13">
          {data.stats.map((stat) => (
            <div
              key={stat.label + stat.value}
              className="flex items-start gap-4 rounded-2xl border-4 border-white bg-linear-to-b from-[#EEF0FD] to-[#FEFEFE] p-4 shadow-[0_10px_30px_rgba(17,74,159,0.10)]"
            >
              {stat.icon && (
                <Image src={stat.icon} alt="" width={58} height={58} className="mt-0.5 shrink-0" />
              )}
              <div>
                <p className="text-32  text-primary">{stat.value}</p>
                <p className="text-18 mt-3 text-paragraph">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Client logo slider, same as the home page clients section */}
        <div className="mt-10 lg:mt-14">
          <LogoSlider partnersData={data.logos} slidecount={5} imgheight="h-[72px] lg:h-[96px] 2xl:h-[124px]" />
        </div>
      </div>
    </section>
  );
}