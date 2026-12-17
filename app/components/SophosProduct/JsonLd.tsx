import { SITE } from "@/app/components/common/site";
import type { SophosProductData } from "./Index";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Product (no price), breadcrumb and FAQ structured data for a Sophos product page
export default function SophosJsonLd({ data, url }: { data: SophosProductData; url: string }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: data.name,
      brand: { "@type": "Brand", name: "Sophos" },
      model: data.name,
      description: data.seo.description,
      url,
      image: `${SITE}${data.image}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: `${SITE}/store` },
        { "@type": "ListItem", position: 2, name: data.category.label, item: `${SITE}${data.category.href}` },
        { "@type": "ListItem", position: 3, name: data.name, item: url },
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
