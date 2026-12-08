import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingReferenceTable from "@/app/components/CablingServicePage/Sections/CablingReferenceTable";
import RelatedServicesMap from "@/app/components/CablingServicePage/Sections/RelatedServicesMap";
import ClientTestimonials from "@/app/components/CablingServicePage/Sections/ClientTestimonials";
import LayoutRequestCTA from "@/app/components/CablingServicePage/Sections/LayoutRequestCTA";
import WifiIntro from "./sections/WifiIntro";
import WifiScope from "./sections/WifiScope";
import WifiZoneLayout from "./sections/WifiZoneLayout";
import WifiSituations from "./sections/WifiSituations";
import WifiPoePlanning from "./sections/WifiPoePlanning";
import WifiDeliverySteps from "./sections/WifiDeliverySteps";
import WifiHandover from "./sections/WifiHandover";
import { TrustedbyData } from "../../common/data";
import { wifiCablingData as data } from "./data";

export default function WifiCabling() {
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
      <WifiIntro data={data.intro} />
      <WifiScope data={data.scope} />
      <WifiZoneLayout data={data.zones} />
      <WifiSituations data={data.situations} />
      <CablingReferenceTable data={data.cables} />
      <WifiPoePlanning data={data.poe} />
      <WifiDeliverySteps data={data.delivery} />
      <WifiHandover data={data.handover} />
      <RelatedServicesMap data={data.relatedServices} />
      <ClientTestimonials data={data.reviews} />
      <FaqSection {...data.faq} />
      <LayoutRequestCTA data={data.contact} />
    </>
  );
}
