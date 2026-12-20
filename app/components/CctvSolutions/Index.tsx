import Link from "next/link";
import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import SixFeaturesGrid, { type dataitem as SixFeaturesData } from "@/app/components/common/PostDevelopmentSection";
import Testimonials from "@/app/components/common/Testimonials";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import EnvironmentTabs, { type EnvironmentData } from "./sections/EnvironmentTabs";
import CameraRange, { type CameraRangeData } from "./sections/CameraRange";
import BeyondCamera, { type BeyondCameraData } from "./sections/BeyondCamera";
import SecurityPrivacy, { type SecurityPrivacyData } from "./sections/SecurityPrivacy";
import SiraBand, { type SiraBandData } from "./sections/SiraBand";
import UpgradeSection, { type UpgradeData } from "./sections/UpgradeSection";
import ProblemSolution, { type ProblemSolutionData } from "./sections/ProblemSolution";
import NumberedGrid, { type NumberedGridData } from "./sections/NumberedGrid";
import BusinessImpact, { type ProcessStep } from "@/app/components/common/CardSectionLte";
import Handover, { type HandoverData } from "./sections/Handover";
import Projects, { type ProjectsData } from "./sections/Projects";
import WhyUs, { type WhyUsData } from "./sections/WhyUs";
import GetStarted, { type GetStartedData } from "./sections/GetStarted";
import rawData from "./data.json";

const data = fillPortfolio(rawData);
const chip = "rounded-full border border-[#d3d3d3] bg-white px-4 py-2 text-18 !leading-[1.2] text-primary";

// CCTV Solutions page (/cctv-solutions). The "#contact" buttons across the page scroll to the Get started section.
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch]" desktopOverlay />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <SixFeaturesGrid data={data.solutionData as SixFeaturesData} variant={"subtitle"} imagePosition="left" subtitleClass="max-w-[120ch]">
      {/* Related ELV services */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#f5f8fc] px-5 py-4 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:px-6 2xl:py-5">
        <p className="text-20 text-primary lg:text-24">
          {data.elvBand.text}{" "}
          <Link href={data.elvBand.link.href} className="underline underline-offset-4 hover:no-underline">
            {data.elvBand.link.text}
          </Link>
        </p>
        <ul className="flex flex-wrap gap-2.5">
          {data.elvBand.chips.map((c) => (
            <li key={c.text}>
              {"href" in c && c.href ? (
                <Link href={c.href} className={`${chip} inline-block transition-colors hover:border-primary`}>
                  {c.text}
                </Link>
              ) : (
                <span className={`${chip} inline-block`}>{c.text}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </SixFeaturesGrid>
    <EnvironmentTabs data={data.environmentData as EnvironmentData} />
    <CameraRange data={data.cameraRange as CameraRangeData} />
    <BeyondCamera data={data.beyondCamera as BeyondCameraData} />
    <SecurityPrivacy data={data.securityPrivacy as SecurityPrivacyData} />
    <SiraBand data={data.siraBand as SiraBandData} />
    <UpgradeSection data={data.upgrade as UpgradeData} />
    <ProblemSolution data={data.whatWeFix as ProblemSolutionData} />
    <BusinessImpact data={data.quoteFactors as ProcessStep} variant="subtitle" />
    <NumberedGrid data={data.delivery as NumberedGridData}>
      {/* What sets your timeline */}
      <div className="mt-10 lg:mt-14">
        <h3 className="text-24 font-medium tracking-[-3%] text-primary">{data.delivery.timeline.title}</h3>
        <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 2xl:gap-14">
          {data.delivery.timeline.items.map((t) => (
            <li key={t.title}>
              <h4 className="text-24 font-medium tracking-[-3%] text-primary">{t.title}</h4>
              <p className="mt-2 max-w-[40ch] text-18 text-paragraph lg:mt-4">{t.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-18 text-primary lg:mt-10">{data.delivery.timeline.note}</p>
      </div>
    </NumberedGrid>
    <Handover data={data.handover as HandoverData} />
    <Projects data={data.projects as ProjectsData} />
    <WhyUs data={data.whyUs as WhyUsData} />
    <Testimonials data={testimonialsData.review} header={data.reviewsHeader} />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={6} />
    <GetStarted id="contact" data={data.getStarted as GetStartedData} />
  </>
);

export default Index;
