import type { Metadata } from "next";
import Index from "@/app/components/Cabling/DataCenterCabling/index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/data-center-cabling") },
};

export default function Page() {
  return <Index />;
}
