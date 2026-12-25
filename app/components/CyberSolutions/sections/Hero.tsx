import type { ReactNode } from "react";
import BannerMain, { type SideFadeVariant } from "@/app/components/common/Banner/BannerMain";
import type { CyberSolutionContent } from "../types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page banner: tag, heading, buttons and key figures over the hero photo (its own crop on phones)
// art: optional inline illustration in place of the hero photo (e.g. the IoT page's animated building SVG)
// darkTone: white copy on a fade in this hex colour, for dark navy banner photos (e.g. the IoT page), from 768px up; phones keep the light banner. Leave off for the usual white fade
// desktopOverlay: the full-width fade over the desktop photo (default on); false uses the banner's standard side fade instead
// sideFadeWide: with desktopOverlay false, keep that side fade on wide screens (1715px+) too
// sideFadeVariant: with desktopOverlay false, look of that side fade: "default" (current), "medium" or "light" (lighter, spread wider)
// noFade: no fade over the desktop photo (1280px+); tablets keep a white fade from the left so the copy stays readable
// page.hideOverlayFrom: optional, the fade over the photo is hidden from this screen width up (px); smaller screens keep it
export default function Hero({
  page,
  art,
  darkTone,
  desktopOverlay = true,
  sideFadeWide = false,
  sideFadeVariant = "default",
  noFade = false,
}: {
  page: CyberSolutionContent; // a full CyberSolutionPage fits too
  art?: ReactNode;
  darkTone?: string;
  desktopOverlay?: boolean;
  sideFadeWide?: boolean;
  sideFadeVariant?: SideFadeVariant;
  noFade?: boolean;
}) {
  const h = page.hero;
  return (
    <BannerMain
      bannerData={{
        crumbs: h.crumbs,
        tag: h.tag,
        heading: h.heading,
        highlightLast: h.highlightLast,
        description: h.description,
        backgroundImage: h.image.src,
        backgroundImageAlt: h.image.alt,
        mobbanner: h.mobileImage ?? h.mobbanner ?? h.image.src,
        keypoints: h.keypoints,
        buttons: h.buttons.map((b) => ({
          text: b.text,
          shortText: b.shortText,
          href: b.href,
          icon: b.icon ? "" : ARROW,
          leadingIcon: b.icon,
          bgButton: b.outline ? "bg-white" : "bg-primary",
          dark: !b.outline,
          hideUrl: b.hideUrl,
        })),
        points: h.points,
      }}
      descstyle="max-w-[60ch]"
      keypointsColumns={1}
      desktopOverlay={desktopOverlay}
      hideOverlayFrom={page.hideOverlayFrom}
      sideFadeWide={sideFadeWide}
      sideFadeVariant={sideFadeVariant}
      customFade={noFade ? "none" : undefined}
      tabletOverlay={noFade}
      darkMode={!!darkTone} darkModeDesktopOnly
      darkTone={darkTone}
      contentWidthLg="60"
      art={art}
    />
  );
}
