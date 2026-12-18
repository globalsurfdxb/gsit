import type { Metadata } from "next";
import { connection } from "next/server";
import Index from "@/app/components/Careers/Index";
import { seo } from "@/app/components/Careers/data";
import { getPublishedCareers } from "@/app/lib/careers";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: canonicalUrl(seo.url) },
  openGraph: { type: "website", siteName: "GS IT", url: seo.url, title: seo.title, description: seo.description, images: [seo.image] },
  twitter: { card: "summary_large_image" },
};

export default async function Page() {
  // Read the jobs on every request, so publishing or closing one in the admin shows at once.
  await connection();
  const careers = await getPublishedCareers();
  return <Index careers={careers} />;
}
