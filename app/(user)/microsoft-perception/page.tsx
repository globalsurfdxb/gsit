import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/microsoft-perception";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

const base = microsoftMetadata(data);

// og:url on the live domain, same as the canonical; title, description and share image come from data.seo
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${data.slug}`) },
};

// The page's own schema from the handoff (IDs on the live domain, so the business reference matches the
// site-wide ProfessionalService); the FAQPage questions follow the visible FAQ
const jsonLd = withVisibleFaq(data.jsonLd, data.faq.faqData);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
      />
      <MicrosoftPage data={data} />
    </>
  );
}
