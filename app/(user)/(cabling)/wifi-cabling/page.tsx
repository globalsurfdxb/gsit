import type { Metadata } from "next";
import WifiCabling from "@/app/components/Cabling/WifiCabling";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/wifi-cabling") },
};

export default function Page() {
  return <WifiCabling />;
}
