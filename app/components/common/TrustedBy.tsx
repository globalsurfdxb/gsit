"use client"


import LogoSlider from "@/app/components/common/LogoSlider";
import SectionTag from "@/app/components/common/SectionTag";
interface BlogCardProps {
  src: string;
  alt: string;
  className?: string;
}

interface SliderKnowledgeInsightsProps {
  TrustedbyData: BlogCardProps[];
  label?: string; // label beside the logos, defaults to "Trusted By"
  small?: boolean; // shorter logos, capped in width and centred in their slots
  logoClass?: string; // opt-in: own logo height classes (replaces the default / small sizes)
  fit?: boolean; // every logo in the same fixed box, scaled to fit (evens out logos of different shapes)
}

export default function TrustedBy({ TrustedbyData, label = "Trusted By", small = false, logoClass, fit = false }: SliderKnowledgeInsightsProps) {
  return (
    <section className="bg-white py-4 md:py-6.5 lg:py-8 2xl:py-[42px] rounded-2xl">
      <div className="container ">
          <div className="flex flex-col md:flex-row item-left md:items-center   gap-4 lg:gap-82">
             <div className="min-w-fit"><SectionTag text={label} /></div>
             <div className="w-[1px] h-[58px] hidden md:block bg-[#CEC9C9]"></div>
            <div className="w-full">
                <LogoSlider partnersData={TrustedbyData} slidecount={5} imgheight={logoClass ?? (fit ? "h-[24px] w-[80px] lg:h-[30px] lg:w-[100px] object-contain mx-auto" : small ? "h-[26px] lg:h-[32px] 3xl:h-[38px] max-w-[40%] object-contain mx-auto" : "h-[42px] lg:h-[50px] 3xl:h-[58px]")}/>
            </div>
          </div>
      </div>
    </section>
  );
}
