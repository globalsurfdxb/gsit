import type { Metadata } from "next";
import Index from "@/app/components/CctvEnvironment/Index";
import { envPageJsonLd, envShareMetadata } from "@/app/components/CctvEnvironment/seo";
import type { EnvPageData } from "@/app/components/CctvEnvironment/types";
import { data as content } from "@/app/components/CctvEnvironment/data/commercial-building-cctv-surveillance-system";
import { pageSeo } from "@/app/components/CctvEnvironment/seo/commercial-building-cctv-surveillance-system";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// Page content (data/…) and this page's own SEO file (seo/…): meta, OG/Twitter, schema and Service details
const data: EnvPageData = { ...content, ...pageSeo };

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  return envShareMetadata(data);
}

export default async function Page() {
  const jsonLd = envPageJsonLd(data, await bannerShareImage(data.banner));
  return (
    <>
      {/* One script per block: WebPage, Service, FAQPage (BreadcrumbList while breadcrumb schema is on) */}
      {jsonLd.map((item) => (
        <script
          key={String(item["@type"])}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
      <Index data={data} />
    </>
  );
}
