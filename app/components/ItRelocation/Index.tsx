import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Overview, { type ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import CutoverTable, { type TechMediumTableData as CutoverTableData } from "@/app/components/common/TableComparison/CompareTable";
import NumberBox, { type cddata as NumberBoxData } from "@/app/components/common/Numbox/NumberBox";
import IndustriesWeServe from "@/app/components/common/IndustriesWeServe";
import ChecklistColumns, { type ChecklistColumnsData } from "@/app/components/common/Sections/ChecklistColumns";
import WhyChooseUsSection, { type dataitem as WhyData } from "@/app/components/common/WhyChooseUsSection";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import ContactCta, { type FeatureItem as CtaData } from "@/app/components/common/Banner/FooterCta";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

// IT Relocation page.
// Hero buttons point to #services (services grid) and #contact (CTA banner).
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData as ITArchitectureData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <div id="services" className="scroll-mt-8">
      <IconCardGrid data={data.servicesData as IconGridData} gridcount={3} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    </div>
    <IconCardGrid data={data.moveTypesData as IconGridData} gridcount={3} iconLeft variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CutoverTable data={data.cutoverData as CutoverTableData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <NumberBox approachData={data.processData as NumberBoxData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
    <IndustriesWeServe data={data.useCasesData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ChecklistColumns data={data.readinessData as ChecklistColumnsData} variant={"subtitleBorder"} subtitleClass="max-w-[110ch]" />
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
