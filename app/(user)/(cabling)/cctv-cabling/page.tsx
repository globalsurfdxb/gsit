import type { Metadata } from "next";
import CCTVCabling from "@/app/components/Cabling/CCTVCabling";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/cctv-cabling") },
};

export default function Page() {
  return <CCTVCabling />;
}
