import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the Yealink partner page, with the Neat category page's enquiry form
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ProductFamilies from "@/app/components/common/Sections/ProductFamilies";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { bannerData, overviewData, rangeData, servicesData, traitsData, whyData, faqHeaderData, enquiryData, footNote } from "./data";

// Neat partner page: the four Neat families link to the Neat category page (/neat-video-conferencing)
const Index = () => (
  <>
    {/* Dark navy banner photo: white copy on a fade in the photo's own navy (was the white fade: <BannerMain bannerData={bannerData} descstyle="max-w-[60ch]" desktopOverlay />) */}
    <BannerMain bannerData={bannerData} darkMode darkModeDesktopOnly darkTone="#05264d" descstyle="max-w-[60ch]" desktopOverlay />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductFamilies data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
