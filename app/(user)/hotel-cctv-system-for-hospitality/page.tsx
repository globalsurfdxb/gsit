import type { Metadata } from "next";
import Index from "@/app/components/CctvEnvironment/Index";
import { envPageJsonLd, envShareMetadata } from "@/app/components/CctvEnvironment/seo";
import { data } from "@/app/components/CctvEnvironment/data/hotel-cctv-system-for-hospitality";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  return envShareMetadata(data);
}

export default function Page() {
  const jsonLd = envPageJsonLd(data);
  return (
    <>
      {/* One script per block: FAQPage (BreadcrumbList while breadcrumb schema is on) */}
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
