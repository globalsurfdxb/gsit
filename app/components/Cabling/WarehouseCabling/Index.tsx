import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import WhyChoose from "@/app/components/CablingServicePage/Sections/WhyChoose";
import { warehouseCablingData } from "./data";
import { WarehouseOverview } from "./Sections/WarehouseOverview";
import { WarehousePlanning } from "./Sections/WarehousePlanning";
import { WarehouseProtection } from "./Sections/WarehouseProtection";
import { WarehouseDelivery } from "./Sections/WarehouseDelivery";
import { WarehouseHandover } from "./Sections/WarehouseHandover";
import { TrustedbyData } from "../../common/data";


export default function WarehouseCabling() {
  const data = warehouseCablingData;

  return (
    <>
      <BannerMain {...data.hero} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <WarehouseOverview data={data.overview} />
      <WarehousePlanning data={data.planning} />
      <WarehouseProtection data={data.protection} />
      <WarehouseDelivery data={data.delivery} />
      <WarehouseHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <WhyChoose data={data.whyChoose} />
      <RelatedServices data={data.relatedServices} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} />
    </>
  );
}
