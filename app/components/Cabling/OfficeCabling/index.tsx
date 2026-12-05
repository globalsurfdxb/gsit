

import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";

import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";

import { TrustedbyData } from "../../common/data";

import CablingOverview from "../../CablingServicePage/Sections/CablingOverview";
import CablingStandards from "../../CablingServicePage/Sections/CablingStandards";
import WhyChoose from "@/app/components/CablingServicePage/Sections/WhyChoose";
import OfficeFitoutSection from "./section/fitout";
import OfficePlanningSection from "./section/planning";
import { officeCablingData } from "./data";

export default function OfficeCabling() {
  const data = officeCablingData;
  return (
    <>
      <BannerMain
        subtitleClassName="!font-medium"
        descriptionClassName="!font-normal !text-[18px] !leading-[1.444]"
        bannerData={data.hero}
        contentWidthLg="50"
        contentWidth3xl="55"
        contentClass="md:!max-w-[55.25%]"
        desktopOverlay
      />
      <TrustedBy TrustedbyData={TrustedbyData} />

      <CablingOverview
        data={data.overview}
        id="what-we-install"
        columnOrder="column"
      />
      <OfficePlanningSection data={data.planning} />
      <OfficeFitoutSection data={data.fitout} />
      <CablingStandards data={data.standards} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <WhyChoose data={data.whyChoose} />
      <RelatedServices data={data.relatedServices} loop={false} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} />
    </>
  );
}
