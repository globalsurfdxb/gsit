import type { Metadata } from "next";
import VillaCabling from "@/app/components/Cabling/VillaCabling";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/villa-cabling") },
};

export default function Page() {
  return <VillaCabling />;
}
