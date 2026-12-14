import type { Metadata, Viewport } from "next";
import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { SITE } from "@/app/components/common/site";
import { businessContinuityDisasterRecovery as data } from "@/app/components/CyberSolutions/data/business-continuity-disaster-recovery-dubai";

const base = solutionMetadata(data);
const s = data.seo;

// The shared head tags plus three from the handoff's <head>: og:image:type, twitter:site and theme-color
export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [{ url: `${SITE}${s.image}`, type: "image/jpeg", width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae" },
};

export const viewport: Viewport = { themeColor: "#114a9f" };

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(data) }} />
    <CyberSolution page={data} />
  </>
);

export default page;
