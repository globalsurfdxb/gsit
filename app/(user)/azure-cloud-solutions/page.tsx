import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftJsonLd, microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/azure-cloud-solutions";
import { canonicalUrl } from "@/app/components/common/site";

const base = microsoftMetadata(data);

// og:url on the live domain, same as the canonical; title, description and share image come from data.seo
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${data.slug}`) },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: microsoftJsonLd(data) }} />
      <MicrosoftPage data={data} />
    </>
  );
}
