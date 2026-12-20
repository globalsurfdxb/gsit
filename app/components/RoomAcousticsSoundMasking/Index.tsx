import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import ServicesCard, { type WifiServicesData as ServicesData } from "@/app/components/common/ServicesCard";
import SixFeaturesGrid, { type dataitem as SixFeaturesData } from "@/app/components/common/PostDevelopmentSection";
import NumberBox, { type cddata as NumberBoxData } from "@/app/components/common/Numbox/NumberBox";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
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

// Room Acoustics & Sound Masking Solutions page.
// Hero buttons point to #solutions (solutions grid) and #contact (CTA banner).
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <div id="solutions" className="scroll-mt-8">
      <ServicesCard data={data.solutionsData as ServicesData} variant={"subtitleBorder"} subtitleClass="max-w-[120ch]" />
    </div>
    <SixFeaturesGrid data={data.featuresData as SixFeaturesData} variant={"defaultBorder"} subtitleClass="lg:max-w-[38ch] xl:max-w-[54ch]" />
    <NumberBox approachData={data.deliverData as NumberBoxData} variant={"subtitleBorder"} subtitleClass="max-w-[80ch]" />
    <IconCardGrid data={data.benefitsData as IconGridData} gridcount={3} variant={"subtitleBorder"} subtitleClass="max-w-[120ch]" />
    <IndustriesWeServe data={data.useCasesData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <WhyChooseUsSection data={data.whyData as WhyData} variant={"subtitle"} subtitleClass="max-w-[80ch]" />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    {/* <TechPartners headerData={data.partnersHeader} variant={"subtitle"} logo={data.partnersLogos} /> */}
    <div id="contact" className="scroll-mt-8">
      <ContactCta data={data.ctaData as CtaData} mobileBgSize="auto" descclass="max-w-[65ch] md:max-w-[38ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]" />
    </div>
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
  </>
);

export default Index;
