import { CircleCheck } from "lucide-react";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import CablingOverview from "@/app/components/CablingServicePage/Sections/CablingOverview";
import CablingStandards from "@/app/components/CablingServicePage/Sections/CablingStandards";
import CablingDelivery from "@/app/components/CablingServicePage/Sections/CablingDelivery";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import WhyChoose from "@/app/components/CablingServicePage/Sections/WhyChoose";
import { TrustedbyData } from "../../common/data";
import { dataCenterCablingData } from "./data";

function PlanningSection({ data }: { data: typeof dataCenterCablingData.planning }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader
          data={data.header}
          variant="default"
          subtitleClass="max-w-[539px]"
          className="[&>p]:leading-[26px]"
        />
        <div className="mt-[52px] grid gap-6 sm:grid-cols-2 2xl:grid-cols-3 2xl:gap-[42px]">
          {data.plans.map((plan) => (
            <article
              key={plan.name}
              className="flex min-w-0 flex-col rounded-2xl border-4 border-white bg-[linear-gradient(to_bottom,#eceffc_0%,#fff_100%)] p-6 shadow-[0_16px_32px_rgba(17,74,159,0.12)] 2xl:h-[476px]"
            >
              <div className="flex min-h-[420px] flex-1 flex-col justify-between 2xl:min-h-0">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <p className="text-[18px] font-medium leading-[32px] tracking-[-0.03em] text-paragraph">{plan.name}</p>
                    <div>
                      <h3 className="text-[24px] font-medium leading-[36px] tracking-[-0.03em] text-primary">{plan.size}</h3>
                      <p className="text-[18px] leading-[26px] text-paragraph">{plan.location}</p>
                    </div>
                  </div>
                  <div className="h-px w-full bg-[#E5E7EB]" aria-hidden="true" />
                  <div className="flex flex-col gap-6">
                    <p className="text-[18px] uppercase leading-[26px] text-primary">We install</p>
                    <ul className="flex flex-col gap-6">
                      {plan.installations.map((item) => (
                        <li
                          key={item}
                          className="flex min-w-0 items-start gap-4 text-[18px] font-medium leading-[32px] tracking-[-0.03em] text-primary"
                        >
                          <span className="flex h-7 w-6 shrink-0 items-center justify-center">
                            <CircleCheck aria-hidden="true" size={18} strokeWidth={2.5} className="fill-primary text-white" />
                          </span>
                          <span className="min-w-0 2xl:whitespace-nowrap">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <CustomButton text={plan.button} href="#request" icon="/assets/images/icons/fullarrow.svg" bgButton="bg-white" dark={false} className="!px-8 !py-2" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DataCenterCabling() {
  const data = dataCenterCablingData;

  return (
    <>
      <BannerMain {...data.hero} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <CablingOverview data={data.overview} id="what-we-install" columnOrder="column" />
      <PlanningSection data={data.planning} />
      <CablingStandards data={data.standards} />
      <CablingDelivery data={data.delivery} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <WhyChoose data={data.whyChoose} />
      <RelatedServices data={data.relatedServices} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} />
    </>
  );
}
