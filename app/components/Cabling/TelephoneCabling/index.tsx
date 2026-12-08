import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingExplainer from "@/app/components/CablingServicePage/Sections/CablingExplainer";
import Services from "@/app/components/CablingServicePage/Sections/Services";
import CablingReferenceTable from "@/app/components/CablingServicePage/Sections/CablingReferenceTable";
import ExistingSystemIssues from "@/app/components/CablingServicePage/Sections/ExistingSystemIssues";
import CablingProcessTimeline from "@/app/components/CablingServicePage/Sections/CablingProcessTimeline";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServicesMap from "@/app/components/CablingServicePage/Sections/RelatedServicesMap";
import ClientTestimonials from "@/app/components/CablingServicePage/Sections/ClientTestimonials";
import LayoutRequestCTA from "@/app/components/CablingServicePage/Sections/LayoutRequestCTA";
import CallRouteLayout from "./sections/CallRouteLayout";
import { TrustedbyData } from "../../common/data";
import { telephoneCablingData as data } from "./data";

export default function TelephoneCabling() {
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
      <CallRouteLayout data={data.callRoute} />
      <CablingReferenceTable data={data.phoneSystems} />
      <ExistingSystemIssues data={data.whenToCall} />
      <CablingProcessTimeline data={data.delivery} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <RelatedServicesMap data={data.relatedServices} />
      <ClientTestimonials data={data.reviews} />
      <FaqSection {...data.faq} />
      <LayoutRequestCTA data={data.contact} />
    </>
  );
}
