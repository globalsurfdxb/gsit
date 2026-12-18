import type { Metadata } from "next";
import CableRearrangement from "@/app/components/Cabling/CableRearrangement";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/cable-rearrangement") },
};

export default function Page() {
  return <CableRearrangement />;
}
