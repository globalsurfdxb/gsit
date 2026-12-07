import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { TrustedbyData } from "@/app/components/common/data";

import Services from "@/app/components/CablingServicePage/Sections/Services";
import Attention from "@/app/components/CablingServicePage/Sections/Attention";
import RackComparison from "@/app/components/CablingServicePage/Sections/RackComparison";
import LiveWork from "@/app/components/CablingServicePage/Sections/LiveWork";
import RepairProcess from "@/app/components/CablingServicePage/Sections/RepairProcess";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import WhyChoose from "@/app/components/CablingServicePage/Sections/WhyChoose";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";

import { cableRearrangementData } from "./data";

export default function CableRearrangement() {
  const data = cableRearrangementData;
  return (
    <>
      <BannerMain
        bannerData={data.hero}
        contentWidthLg="57"
        contentWidth3xl="57"
        descstyle="max-w-[895px]"
        desktopOverlay
        bannerCtaBeforeDescription
        bannerCtaClassName="!text-[24px] !leading-[36px] !tracking-[-0.03em] !py-0"
        keypointsAfterButtons
        keypointsStyle="bullet"
        keypointsColumns={4}
        keypointTextClassName="!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium"
        descriptionClassName="lg:!text-[18px] 3xl:!text-[18px] lg:!leading-[26px] 3xl:!leading-[26px] lg:!tracking-[0] 3xl:!tracking-[0]"
      />
      <TrustedBy TrustedbyData={TrustedbyData} />

      <Services data={data.services} />
      <Attention data={data.attention} />
      <RackComparison data={data.rackComparison} />
      <LiveWork data={data.liveWork} />
      <RepairProcess data={data.repairProcess} />
      <Pricing data={data.pricing} />
      <WhyChoose data={data.whyChoose} />
      <RelatedServices data={data.relatedServices} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} />
    </>
  );
}
