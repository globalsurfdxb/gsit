import LogoSlider from "@/app/components/common/LogoSlider";
import type { LogoItem } from "@/app/components/common/logos";

interface CertificationsStripProps {
  title: string;
  certifications: LogoItem[];
}

// "Certifications Held by Our Engineers": a divider, the title, then the rotating logo strip "Trusted By" uses.
// Every badge sits in one fixed box, scaled to fit, so square and wide badges look the same size.
export default function CertificationsStrip({ title, certifications }: CertificationsStripProps) {
  return (
    <div className="mt-10 border-t border-[#e5e5e5] pt-8 lg:mt-[66px] lg:pt-[66px]">
      <h3 className="text-primary text-32 font-medium tracking-[-3%]">{title}</h3>
      <div className="mt-6 lg:mt-8">
        <LogoSlider
          partnersData={certifications.map((cert) => ({ src: cert.logo, alt: cert.alt }))}
          slidecount={5}
          imgheight="h-[36px] w-[80px] md:h-[44px] md:w-[96px] lg:h-[60px] lg:w-[130px] 3xl:h-[68px] 3xl:w-[148px] object-contain mx-auto"
        />
      </div>
    </div>
  );
}
