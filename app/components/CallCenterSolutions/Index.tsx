import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import SixFeaturesGrid, { type dataitem as SixFeaturesData } from "@/app/components/common/PostDevelopmentSection";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import NumberBox, { type cddata as NumberBoxData } from "@/app/components/common/Numbox/NumberBox";
import IndustriesWeServe from "@/app/components/common/IndustriesWeServe";
import WhyChooseUsSection, { type dataitem as WhyData } from "@/app/components/common/WhyChooseUsSection";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import ContactCta, { type FeatureItem as CtaData } from "@/app/components/common/Banner/FooterCta";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

// Call Center Solutions page.
// Hero buttons point to #features (features grid) and #contact (CTA banner).
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <SixFeaturesGrid data={data.capabilitiesData as SixFeaturesData} variant={"defaultBorder"} subtitleClass="lg:max-w-[38ch] xl:max-w-[54ch]" />
    <div id="features" className="scroll-mt-8">
      <IconCardGrid data={data.featuresData as IconGridData} gridcount={3} variant={"defaultBorder"} subtitleClass="max-w-[56ch]" />
    </div>
    <NumberBox approachData={data.processData as NumberBoxData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <IconCardGrid data={data.benefitsData as IconGridData} gridcount={3} iconLeft variant={"default"} subtitleClass="max-w-[56ch]" />
    <IndustriesWeServe data={data.useCasesData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <WhyChooseUsSection data={data.whyData as WhyData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <TechPartners headerData={data.partnersHeader} variant={"subtitle"} logo={data.partnersLogos} />
    <div id="contact" className="scroll-mt-8">
      <ContactCta data={data.ctaData as CtaData} descclass="max-w-[65ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]" />
    </div>
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
  </>
);

export default Index;
