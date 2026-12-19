import type { Metadata } from "next";
import Index from "@/app/components/Blog/Index";
import { articles, seo } from "@/app/components/Blog/data";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: canonicalUrl(seo.url) },
  openGraph: { type: "website", siteName: "GS IT", url: seo.url, title: seo.title, description: seo.description, images: [seo.image] },
  twitter: { card: "summary_large_image" },
};

// Blog listing schema, built from the same article list the page renders
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "GS IT Insights",
  url: seo.url,
  publisher: { "@type": "Organization", name: "GS IT", url: "https://www.gs-it.ae" },
  blogPost: articles
    .filter((a) => a.href !== "#")
    .map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      datePublished: a.date,
      url: new URL(a.href, seo.url).toString(),
    })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Index />
    </>
  );
}
