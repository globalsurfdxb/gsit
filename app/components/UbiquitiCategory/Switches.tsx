import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import { footNote } from "@/app/components/UbiquitiProduct/shared";
import RangeGroups from "./Sections/RangeGroups";
import { bannerData, rangeData, compareData, servicesData, faqHeaderData, enquiryData } from "./switches-data";

// Ubiquiti switches category page: every UniFi switch by series, linking to /store/network-switches/ubiquiti/<slug>.
// "Ask about it" on a card and "Book a consultation" open the quote form at the bottom (#start) with the choice filled in.
const Switches = () => (
  <>
    <BannerMain bannerData={bannerData as BannerData} descstyle="max-w-[60ch]" desktopOverlay />
    <RangeGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <IconCardGrid data={compareData as IconGridData} gridcount={4} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <IconCardGrid data={servicesData as IconGridData} gridcount={4} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Switches;
