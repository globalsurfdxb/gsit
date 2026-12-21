import type { ReactNode } from "react";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import type { CyberSolutionPage } from "../types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page banner: tag, heading, buttons and key figures over the hero photo (its own crop on phones)
// art: optional inline illustration in place of the hero photo (e.g. the IoT page's animated building SVG)
// darkTone: white copy on a fade in this hex colour, for dark navy banner photos (e.g. the IoT page); leave off for the usual white fade
export default function Hero({ page, art, darkTone }: { page: CyberSolutionPage; art?: ReactNode; darkTone?: string }) {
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
      desktopOverlay
      darkMode={!!darkTone}
      darkTone={darkTone}
      contentWidthLg="57"
      art={art}
    />
  );
}
