import Link from "next/link";
import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Yealink IP phones and Fortinet/Cisco category pages
import WaysCards, { type WaysDataType } from "@/app/components/common/Sections/WaysCards";
import FilterCatalogue from "@/app/components/common/Sections/FilterCatalogue";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import CompareTable from "@/app/components/common/TableComparison/CompareTable";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import BarcoCta, { type CtaDataType } from "@/app/components/common/Sections/BarcoCta";
import {
  bannerData,
  waysData,
  catalogueData,
  featuresData,
  replacedData,
  procedureData,
  faqHeaderData,
  ctaData,
  footNote,
  AMC_URL,
  CONTACT_URL,
} from "./data";

// HP Poly phones category page (/hp-poly-phones)
const Index = () => (
  <>
    <BannerMain bannerData={bannerData as FeatureItem} descstyle="max-w-[60ch]" desktopOverlay />
    <WaysCards data={waysData as WaysDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FilterCatalogue
      data={catalogueData}
      variant={"defaultBorder"}
      subtitleClass="max-w-[52ch]"
      enquireHref={CONTACT_URL}
      imageAspect="aspect-[4/3]"
      specCols="grid-cols-[84px_1fr]"
    />
    <ServicesGrid data={featuresData as ServicesDataType} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CompareTable data={replacedData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]">
      <p className="mt-6 text-16 text-paragraph lg:mt-8 lg:text-18">
        Ongoing support for your phones is available through our{" "}
        <Link href={AMC_URL} className="text-primary underline underline-offset-2 hover:no-underline">
          IT AMC
        </Link>
        . For meeting rooms, see{" "}
        <Link href="/hp-poly-video-conferencing" className="text-primary underline underline-offset-2 hover:no-underline">
          HP Poly video conferencing in Dubai
        </Link>
        , or go back to the{" "}
        <Link href="/poly-partner-dubai" className="text-primary underline underline-offset-2 hover:no-underline">
          HP Poly partner page
        </Link>
        .
      </p>
    </ProcedureSteps>
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <BarcoCta data={ctaData as CtaDataType} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
