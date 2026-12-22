import type { Metadata } from "next";
import Index from "@/app/components/ItRelocation/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { itRelocation as page } from "@/app/components/ItRelocation/data";

const base = managedItMetadata(page);

// og:url on the live domain, same as the canonical (the shared helper uses the site address)
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${page.slug}`) },
};

const page_ = () => <Index />;

export default page_;
