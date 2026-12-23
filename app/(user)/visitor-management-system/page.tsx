import type { Metadata } from "next";
import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { visitorManagementSystem } from "@/app/components/ElvServices/data/visitor-management-system";

const base = elvMetadata(visitorManagementSystem);

// og:locale from the handoff (en_AE)
export const metadata: Metadata = { ...base, openGraph: { ...base.openGraph, locale: "en_AE" } };

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd(visitorManagementSystem) }} />
    <ElvService page={visitorManagementSystem} />
  </>
);

export default page;
