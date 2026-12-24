import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import type { ManagedItContent } from "../types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page banner over the hero photo, then the client logo strip
export default function Hero({ page }: { page: ManagedItContent }) {
  const h = page.hero;
  return (
    <>
    <BannerMain
      bannerData={{
        tag: h.tag,
        heading: h.heading,
        highlightLast: h.highlightLast,
        description: h.description,
        backgroundImage: h.image.src,
        backgroundImageAlt: h.image.alt,
        mobbanner: h.mobileImage.src,
        mobbannerAlt: h.mobileImage.alt,
        tabletImage: h.tabletImage,
        buttons: h.buttons.map((b) => ({
          text: b.text,
          shortText: b.shortText,
          mobileText: b.mobileText,
          href: b.href,
          hideUrl: b.hideUrl,
          icon: ARROW,
          bgButton: b.transparent ? "bg-transparent" : b.outline ? "bg-white" : "bg-primary",
          hoverBg: b.transparent ? "bg-white/40" : undefined,
          dark: !b.outline,
        })),
        points: h.points,
      }}
      descstyle="max-w-[60ch]"
      desktopOverlay
      // noFade: an empty fade layer in place of the white one
      customFade={h.noFade ? "none" : undefined}
      contentWidthLg="57"
      mobileImageRatio={h.mobileImageRatio}
      mobileImagePosition={h.mobileImagePosition}
      tabletOverlay={h.tabletOverlay}
    />
      <TrustedBy TrustedbyData={page.trustedBy} small={page.trustedBySmall} />
    </>
  );
}
