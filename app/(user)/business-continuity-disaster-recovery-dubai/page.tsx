import type { Metadata, Viewport } from "next";
import Index from "@/app/components/CyberSolutions/BusinessContinuityDisasterRecoveryDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { businessContinuityDisasterRecovery as data } from "@/app/components/CyberSolutions/BusinessContinuityDisasterRecoveryDubai/data";

const base = solutionMetadata(data);
const s = data.seo;

// The shared head tags plus three from the handoff's <head>: og:image:type, twitter:site and theme-color
export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/business-continuity-disaster-recovery-dubai") },
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [{ url: `${SITE}${s.image}`, type: "image/jpeg", width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae" },
};

export const viewport: Viewport = { themeColor: "#114a9f" };

const page = () => (
  <Index />
);

export default page;
