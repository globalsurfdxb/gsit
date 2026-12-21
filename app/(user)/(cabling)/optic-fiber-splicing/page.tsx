import type { Metadata } from "next";
import FiberOpticSplicing from "@/app/components/Cabling/FiberOpticSplicing";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { fiberSplicingAssets } from "@/app/components/Cabling/FiberOpticSplicing/data";

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${fiberSplicingAssets.heroMobile}`,
  type: "image/jpeg",
  width: 920,
  height: 765,
  alt: "Fiber cleaver holding a stripped optical fiber, with a yellow fiber cable on a steel bench",
};

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/optic-fiber-splicing") },
  openGraph: { type: "website", siteName: "GS IT", url: `${SITE}/optic-fiber-splicing`, images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function Page() {
  return <FiberOpticSplicing />;
}
