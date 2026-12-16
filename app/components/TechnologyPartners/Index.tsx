import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import PartnerDirectory from "./Directory";
import { technologyPartnersPage as page } from "./data";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Technology partners page: hero, partner directory, choosing-a-brand FAQ, contact banner
export default function TechnologyPartners() {
  const h = page.hero;
  const c = page.contact;
  return (
    <>
      <BannerMain
        bannerData={{
          tag: h.tag,
          heading: h.heading,
          highlightLast: h.highlightLast,
          description: h.description,
          backgroundImage: h.image,
          backgroundImageAlt: h.imageAlt,
          mobbanner: h.mobileImage,
          mobbannerAlt: h.imageAlt,
          buttons: h.buttons.map((b) => ({
            text: b.text,
            href: b.href,
            icon: ARROW,
            bgButton: b.outline ? "bg-white" : "bg-primary",
            dark: !b.outline,
          })),
        }}
        descstyle="max-w-[44ch]"
        desktopOverlay
        contentWidthLg="57"
      />
      <PartnerDirectory />
      <FaqSection faqHeaderData={page.faq.head} faqData={page.faq.items} variant="subtitle" numberOfListLeft={2} />
      <div id="contact" className="scroll-mt-8">
        <FooterCta
          data={{
            backgroundImage: c.image,
            mobbanner: c.image,
            tag: c.tag,
            heading: c.heading,
            highlightLast: c.highlightLast,
            description: c.description,
            cta: c.button.text,
            ctaHref: c.button.href,
          }}
          descclass="max-w-[48ch]"
        />
      </div>
    </>
  );
}
