import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CablingDelivery from "@/app/components/CablingServicePage/Sections/CablingDelivery";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import LucideIcon from "@/app/components/common/LucideIcon";
import { TrustedbyData } from "../../common/data";
import { villaCablingData } from "./data";
import CablingStandards from "../../CablingServicePage/Sections/CablingStandards";
import CablingOverview from "../../CablingServicePage/Sections/CablingOverview";
import PlanningSection from "./section/planning";
import ProblemsSection from "./section/problem";
import WhyChoose from "@/app/components/CablingServicePage/Sections/WhyChoose";

export default function VillaCabling() {
  const data = villaCablingData;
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
      <PlanningSection />
      <ProblemsSection />
   
      <CablingStandards data={data.standards} />
      <CablingDelivery
        data={{
          header: data.delivery.header,
          steps: data.delivery.steps,
          workLabel: data.delivery.workLabel,
          liveRules: data.delivery.rules,
        }}
      />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <WhyChoose data={data.whyChoose} />
      <RelatedServices data={data.relatedServices} loop={false} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} />
    </>
  );
}
