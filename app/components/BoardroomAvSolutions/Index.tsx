import BannerMain from "@/app/components/common/Banner/BannerMain";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import EquipmentAccordionTabs from "@/app/components/common/AvSections/EquipmentAccordionTabs";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import ChallengesTable from "@/app/components/common/AvSections/ChallengesTable";
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import SizingGuide from "@/app/components/common/AvSections/SizingGuide";
import AuthorisedPartners from "@/app/components/common/AvSections/AuthorisedPartners";
import HowWeWork from "@/app/components/common/AvSections/HowWeWork";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactCta from "@/app/components/common/Banner/FooterCta";

import RelatedServicesSection from "@/app/components/common/AvSections/RelatedServicesSection";
import { data } from "./data";

const Index = () => (
  <>
    {/* customFade="none": no white overlay over the banner photo (the desktop banner photo has its own light fade behind the copy).
        tabletOverlay: white fade from the left on md to xl only (768–1279px), so the copy stays readable over the photo */}
    <BannerMain
      bannerData={data.bannerData}
      contentWidthLg="60"
      desktopOverlay
      hideOverlayFrom={1715}
      contentClass="md:!max-w-[75%]"
    />
    <TrustedBy TrustedbyData={TrustedbyData} />
    {/* Overview cards: on phones the grey of the card gradient starts top left (mirrored angle); tablet and up keep the default (top right) */}
    <Overview
      data={data.overviewData}
      bgColor="bg-[linear-gradient(103.31deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] md:bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)]"
      variant={"defaultBorder"}
      subtitleClass="max-w-[47ch]"
    />
    <div id="sizing" className="scroll-mt-8">
      <SizingGuide
        data={data.sizingData}
        renderAllTiers
        variant={"default"}
        subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[56ch]"
      />
    </div>
    <EquipmentAccordionTabs
      data={data.systemData}
      gridcount="4"
      groupTitleTag="p"
      variant={"defaultBorder"}
      subtitleClass=" lg:max-w-[40ch] 2xl:max-w-[49ch]"
    />
    <AuthorisedPartners
      headerData={data.partnersHeader}
      category={data.partnersCategories}
      certTitle={data.certTitle}
      certifications={data.certifications}
      variant={"default"}
    />

    <IconCardGrid
      data={data.formatsData}
      gridcount={4}
      variant={"subtitle"}
      subtitleClass="max-w-[110ch]"
    />
    <ChallengesTable
      data={data.challengesData}
      variant={"default"}
      subtitleClass="lg:max-w-[40ch] 2xl:max-w-[52ch]"
    />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <WhyChooseUs
      data={data.whyData}
      variant={"default"}
      subtitleClass=" lg:max-w-[40ch] 2xl:max-w-[55ch]"
    />

    <HowWeWork
      data={data.deploymentData}
      listTitleTag="h3"
      variant={"subtitle"}
      subtitleClass=""
    />
    <FaqSection
      faqHeaderData={data.faqHeaderData}
      faqData={data.faqHeaderData.faqData}
      variant={"default"}
      numberOfListLeft={5}
    />
    <div id="contact" className="scroll-mt-8">
      <ContactCta
        data={data.ctaData}
        descclass="max-w-[65ch]"
        hideOverlay3xl
        sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]"
      />
    </div>

    <RelatedServicesSection
      data={data.relatedServicesData}
      variant={"defaultBorder"}
      subtitleClass=" lg:max-w-[40ch] 3xl:max-w-[53ch]"
    />
  </>
);

export default Index;
