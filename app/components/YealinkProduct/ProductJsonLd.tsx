import type { YealinkProductData } from "./Index";
import { SITE } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

type JsonLdData = Pick<YealinkProductData, "name" | "heroData" | "faqHeaderData">;

// Breadcrumb and FAQ structured data for a product page.
// The breadcrumb follows the product's own crumbs, so each category keeps its trail.
export default function ProductJsonLd({ data }: { data: JsonLdData }) {
  const trail = data.heroData.crumbs.filter((c) => c.href);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ...trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE}${c.href}` })),
        { "@type": "ListItem", position: trail.length + 1, name: data.name },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqHeaderData.faqData.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />;
}
