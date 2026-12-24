import type { Metadata } from "next";
import Index, { heroBanner } from "@/app/components/CyberSolutions/IntercomSystems/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { intercomSystems } from "@/app/components/CyberSolutions/IntercomSystems/data";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = solutionMetadata(intercomSystems);
  const shareImage = await bannerShareImage(heroBanner);
  return {
    ...base,
    openGraph: { ...base.openGraph, images: shareImage ? [shareImage] : undefined },
    twitter: { ...base.twitter, images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined },
  };
}

const page = () => <Index />;

export default page;
