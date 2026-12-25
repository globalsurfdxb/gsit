import type { Metadata, Viewport } from "next";
import Index from "@/app/components/CyberSolutions/DlpSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import type { CyberSolutionPage } from "@/app/components/CyberSolutions/types";
import { dlpSolutions as content } from "@/app/components/CyberSolutions/DlpSolutions/data";
import { pageSeo } from "@/app/components/CyberSolutions/DlpSolutions/seo";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema.
// The share image is the page's own -og.jpg (set in seo.ts), not the mobile banner.
const page: CyberSolutionPage = { ...content, ...pageSeo };

export const metadata: Metadata = solutionMetadata(page);

export const viewport: Viewport = { themeColor: "#114a9f" };

export default function Page() {
  return <Index page={page} />;
}
