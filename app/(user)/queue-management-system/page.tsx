import type { Metadata } from "next";
import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { queueManagementSystem } from "@/app/components/ElvServices/data/queue-management-system";

const base = elvMetadata(queueManagementSystem);

// og:locale from the handoff (en_AE)
export const metadata: Metadata = { ...base, openGraph: { ...base.openGraph, locale: "en_AE" } };

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd(queueManagementSystem) }} />
    <ElvService page={queueManagementSystem} />
  </>
);

export default page;
