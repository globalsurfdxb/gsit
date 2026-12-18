import type { Metadata } from "next";
import Index from "@/app/components/Cabling/WarehouseCabling/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/warehouse-cabling") },
};

export default function Page() {
  return <Index />;
}
