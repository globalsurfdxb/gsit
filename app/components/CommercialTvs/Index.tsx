import Link from "next/link";
import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import WhyChooseUsSection, { type dataitem as WhyData } from "@/app/components/common/WhyChooseUsSection";
import FilterCatalogue from "@/app/components/common/Sections/FilterCatalogue";
import CompareTable from "@/app/components/common/TableComparison/CompareTable";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import {
  bannerData,
  whyData,
  catalogueData,
  compareData,
  procedureData,
  serviceLinks,
  faqHeaderData,
  enquiryData,
} from "./data";

const linkCls = "text-primary underline underline-offset-2 hover:no-underline";

// Commercial TVs store category page (/store/commercial-tvs).
// "Request a quote" and each card's "Ask about this model" open the quote form at the bottom (#start) with the model filled in.
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as FeatureItem} descstyle="max-w-[62ch]" desktopOverlay />
    <WhyChooseUsSection data={whyData as WhyData} variant={"subtitleBorder"} subtitleClass="max-w-[80ch]" />
    <FilterCatalogue
      data={catalogueData}
      variant={"defaultBorder"}
      subtitleClass="max-w-[52ch]"
      enquireHref="#start"
      imageAspect="aspect-[3/2]"
      specCols="grid-cols-[104px_1fr]"
    />
    <CompareTable data={compareData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]">
      <p className="mt-6 max-w-[110ch]   text-paragraph lg:mt-8  text-18">
        Mounting and cabling are handled by our{" "}
        <Link href={serviceLinks.installation} className={linkCls}>
          AV installation team
        </Link>
        , and ongoing care runs through an{" "}
        <Link href={serviceLinks.amc} className={linkCls}>
          AV AMC
        </Link>
        . Need screens beyond guest rooms, such as lobby displays or menu boards? See{" "}
        <Link href={serviceLinks.signage} className={linkCls}>
          digital signage solutions in Dubai
        </Link>
        , or{" "}
        <Link href={serviceLinks.iptv} className={linkCls}>
          IPTV solutions
        </Link>{" "}
        if you need live channels delivered over your network.
      </p>
    </ProcedureSteps>
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={2} />
    <EnquiryTabs data={enquiryData} />
  </>
);

export default Index;
