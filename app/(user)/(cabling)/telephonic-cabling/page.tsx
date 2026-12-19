import type { Metadata } from "next";
import TelephoneCabling from "@/app/components/Cabling/TelephoneCabling";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/telephonic-cabling") },
};

export default function Page() {
  return <TelephoneCabling />;
}
