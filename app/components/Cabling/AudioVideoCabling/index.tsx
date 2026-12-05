import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import Services from "@/app/components/CablingServicePage/Sections/Services";
import CablingExplainer from "@/app/components/CablingServicePage/Sections/CablingExplainer";
import CablingReferenceTable from "@/app/components/CablingServicePage/Sections/CablingReferenceTable";
import ExistingSystemIssues from "@/app/components/CablingServicePage/Sections/ExistingSystemIssues";
import CablingProcessTimeline from "@/app/components/CablingServicePage/Sections/CablingProcessTimeline";
import RelatedServicesMap from "@/app/components/CablingServicePage/Sections/RelatedServicesMap";
import ClientTestimonials from "@/app/components/CablingServicePage/Sections/ClientTestimonials";
import LayoutRequestCTA from "@/app/components/CablingServicePage/Sections/LayoutRequestCTA";
import MeetingRoomLayout from "./section/MeetingRoomLayout";
import { TrustedbyData } from "../../common/data";
import { audioVideoCablingData as data } from "./data";

export default function AudioVideoCabling() {
  return (
    <>
      <BannerMain
        bannerData={data.hero}
        contentWidthLg="55"
        contentWidth3xl="55"
        contentClass="md:!max-w-[55.25%]"
        subtitleClassName="!font-medium"
        descriptionClassName="!font-normal !text-[18px] !leading-[1.444]"
        desktopOverlay
      />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <CablingExplainer data={data.explainer} />
      <Services data={data.services} />
      <MeetingRoomLayout data={data.meetingRoomLayout} />
      <CablingReferenceTable data={data.cableBySignal} />
      <ExistingSystemIssues data={data.existingIssues} />
      <CablingProcessTimeline data={data.delivery} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <RelatedServicesMap data={data.relatedServices} />
      <ClientTestimonials data={data.whyChoose} />
      <FaqSection {...data.faq} />
      <LayoutRequestCTA data={data.contact} />
    </>
  );
}
