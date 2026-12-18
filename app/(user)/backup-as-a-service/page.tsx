import type { Metadata, Viewport } from "next";
import Index from "@/app/components/CyberSolutions/BackupAsAService/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { backupAsAService } from "@/app/components/CyberSolutions/BackupAsAService/data";

const base = solutionMetadata(backupAsAService);
const s = backupAsAService.seo;

// The shared head tags plus three from the handoff's <head>: og:image:type, twitter:site and theme-color
export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/backup-as-a-service") },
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
