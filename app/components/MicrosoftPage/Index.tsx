import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CustomButton from "@/app/components/common/CustomButton";
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import ProductCards from "@/app/components/common/Sections/ProductCards";
import OptionCards from "@/app/components/common/Sections/OptionCards";
import WaysCards from "@/app/components/common/Sections/WaysCards";
import MediaBlock from "@/app/components/common/Sections/MediaBlock";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import CtaBand from "@/app/components/common/Sections/CtaBand";
import ListCards, { ListCardRow } from "@/app/components/common/Sections/ListCards";
import ArchitectureFlow from "@/app/components/common/Sections/ArchitectureFlow";
import { WhyFigures } from "@/app/components/common/Sections/WhyMetrics";
import { OptionTableBlock } from "@/app/components/common/Sections/OptionCards";
import type { MicrosoftPageData, Section } from "./types";

// Microsoft partner, category and product pages (and pages in the same design, e.g. /cloud-migration):
// hero, the page's sections in order, FAQ and the enquiry form

const head = { variant: "defaultBorder", subtitleClass: "max-w-[52ch]" } as const;

// Sections without an id prop of their own get a wrapper, so jump links (e.g. "#products") land on them
const Anchor = ({ id, children }: { id?: string; children: React.ReactNode }) =>
  id ? (
    <div id={id} className="scroll-mt-4">
      {children}
    </div>
  ) : (
    <>{children}</>
  );

function Block({ s }: { s: Section }) {
  switch (s.type) {
    case "bento":
      return (
        <Anchor id={s.id}>
          <OverviewBento data={s.data} {...head} />
        </Anchor>
      );
    case "families":
      return (
        <Anchor id={s.id}>
          <FamilyGroups data={s.data} {...head} />
        </Anchor>
      );
    case "services":
      return (
        <Anchor id={s.id}>
          <ServicesGrid data={s.data} columns={s.columns} tint={s.tint} {...head}>
            {s.figures && <WhyFigures items={s.figures} />}
            {s.band && <CtaBand data={s.band} />}
          </ServicesGrid>
        </Anchor>
      );
    case "steps":
      return (
        <Anchor id={s.id}>
          <ProcedureSteps data={s.data} columns={s.columns} {...head}>
            {s.buttons && (
              <div className="mt-5 flex flex-wrap gap-4">
                {s.buttons.map((b) => (
                  <CustomButton key={b.text} text={b.text} icon={b.icon} bgButton={b.bgButton} dark={b.dark} href={b.href} hideUrl={b.hideUrl} />
                ))}
              </div>
            )}
            {s.cards && <ListCardRow items={s.cards} white className="mt-3" />}
            {s.table && <OptionTableBlock table={s.table} />}
            {s.band && <CtaBand data={s.band} />}
          </ProcedureSteps>
        </Anchor>
      );
    case "why":
      return (
        <Anchor id={s.id}>
          <WhyMetrics data={s.data} {...head} />
        </Anchor>
      );
    case "products":
      return <ProductCards id={s.id} data={s.data} {...head} />;
    case "options":
      return <OptionCards id={s.id} data={s.data} {...head} />;
    case "ways":
      return (
        <Anchor id={s.id}>
          <WaysCards data={s.data} {...head} />
        </Anchor>
      );
    case "media":
      return <MediaBlock id={s.id} data={s.data} {...head} />;
    case "architecture":
      return (
        <Anchor id={s.id}>
          <ArchitectureFlow data={s.data} {...head} />
        </Anchor>
      );
    case "lists":
      return (
        <Anchor id={s.id}>
          <ListCards data={s.data} {...head} />
        </Anchor>
      );
  }
}

const MicrosoftPage = ({ data }: { data: MicrosoftPageData }) => (
  <>
    {data.heroPhoto ? (
      <BannerMain
        bannerData={data.hero}
        descstyle={data.heroDescWidth ?? "max-w-[60ch]"}
        desktopOverlay={data.heroOverlay}
        hideOverlayFrom={data.heroOverlayHideFrom}
        overlayFade={data.heroOverlayFade}
        // "none": an empty fade layer in place of the default white one
        contentWidthLg="60"
        customFade={data.heroNoFade ? "none" : undefined}
        tabletOverlay={data.heroTabletOverlay}
        contentClass="md:!max-w-[65%]"
        // Dark hero only on pages with heroDark; phones keep the light hero
        darkMode={data.heroDark}
        darkModeDesktopOnly
      />
    ) : (
      <BannerMain bannerData={data.hero} descstyle={data.heroDescWidth ?? "max-w-[60ch]"} productShot framed />
    )}
    {data.sections.map((s, i) => (
      <Block key={i} s={s} />
    ))}
    <FaqSection faqHeaderData={data.faq} faqData={data.faq.faqData} variant="default" showAllOnMobile={data.faq.showAllOnMobile} />
    <EnquiryTabs data={data.enquiry} />
    <p className="py-2 text-center text-[13px] text-paragraph">{data.footNote}</p>
  </>
);

export default MicrosoftPage;
