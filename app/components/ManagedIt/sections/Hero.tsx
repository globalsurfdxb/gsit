import BannerMain, { type SideFadeVariant } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import type { ManagedItContent } from "../types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page banner over the hero photo, then the client logo strip
// leftFade (opt-in): white side fade from the left behind the copy, in place of the full-width fade, even when the
//   data sets noFade. Its look: "default", "medium" or "light" (lighter, spread wider). Left off: the banner as before.
// hideOverlayFrom (opt-in): every fade over the photo is hidden from this screen width up (px); smaller screens keep it
export default function Hero({
  page,
  leftFade,
  hideOverlayFrom,
}: {
  page: ManagedItContent;
  leftFade?: SideFadeVariant;
  hideOverlayFrom?: number;
}) {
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
      // leftFade: the side fade from the left (BannerMain draws it only without desktopOverlay)
      desktopOverlay={!leftFade}
      sideFadeVariant={leftFade}
      // noFade: an empty fade layer in place of the white one (unless leftFade is set)
      customFade={h.noFade && !leftFade ? "none" : undefined}
      hideOverlayFrom={hideOverlayFrom}
      contentWidthLg="60"
      mobileImageRatio={h.mobileImageRatio}
      mobileImagePosition={h.mobileImagePosition}
      tabletOverlay={h.tabletOverlay}
    />
      <TrustedBy TrustedbyData={page.trustedBy} small={page.trustedBySmall} />
    </>
  );
}
