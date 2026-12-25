import type { Metadata } from "next";
import Index from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import type { CyberSolutionPage } from "@/app/components/CyberSolutions/types";
import { webApplicationFirewall as content } from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/data";
import { pageSeo } from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/seo";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema.
// The share image is the page's own -og.jpg (set in seo.ts); the page has no mobile banner.
const page: CyberSolutionPage = { ...content, ...pageSeo };

export const metadata: Metadata = solutionMetadata(page);

export default function Page() {
  return <Index page={page} />;
}
