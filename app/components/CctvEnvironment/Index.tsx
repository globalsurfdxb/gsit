import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { clientLogos } from "@/app/components/CctvAmc/data";
import { EnvSectionView } from "./Sections";
import ConsultCta from "./ConsultCta";
import type { EnvPageContent } from "./types";

// CCTV environment page (split-hero template from the CCTV handoff): hero, clients, the page's sections in order, FAQs, consultation form.
// Takes the visible content only (it never reads seo or service), so pages with or without their own SEO file both fit.
const Index = ({ data: raw }: { data: EnvPageContent }) => {
  const data = fillPortfolio(raw); // {phone}, {phone_href}, {years} tokens
  const logos = Array.isArray(data.clients) ? clientLogos.filter((l) => (data.clients as string[]).includes(l.alt)) : clientLogos;
  return (
    <>
      <BannerMain
        bannerData={data.banner}
        descstyle="max-w-[65ch]"
        desktopOverlay
        customFade={data.bannerNoFade ? "none" : undefined}
        tabletOverlay={data.bannerNoFade && !data.bannerDark}
        darkMode={data.bannerDark} darkModeDesktopOnly
        darkAccentPrimary={data.bannerAccentPrimary}
        hideOverlayFrom={data.bannerOverlayHideFrom}
      />
      {data.clients && <TrustedBy TrustedbyData={logos} label="Our clients" fit />}
      {data.sections.map((s) => (
        // heading look: the section's own head.variant, else the page's headVariant
        <EnvSectionView key={s.id} section={{ ...s, head: { ...s.head, variant: s.head.variant ?? data.headVariant } }} />
      ))}
      <FaqSection
        faqHeaderData={data.faq}
        faqData={data.faq.faqData}
        variant={"default"}
      />
      <ConsultCta data={data.consult} />
    </>
  );
};

export default Index;
