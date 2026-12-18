import type { Metadata } from "next";
import OfficeCabling from "@/app/components/Cabling/OfficeCabling";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/office-cabling") },
};

export default function Page() {
  return <OfficeCabling />;
}
