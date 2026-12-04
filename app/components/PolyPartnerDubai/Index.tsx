import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Yealink and Cisco partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ProductFamilies from "@/app/components/common/Sections/ProductFamilies";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import BarcoCta from "@/app/components/common/Sections/BarcoCta";
import { bannerData, overviewData, rangeData, servicesData, traitsData, whyData, faqHeaderData, ctaData, footNote } from "./data";

// HP Poly partner page (/poly-partner-dubai): links to the HP Poly video conferencing and phones category pages
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as FeatureItem} descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductFamilies data={rangeData} columns={2} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} columns={4} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <BarcoCta data={ctaData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
