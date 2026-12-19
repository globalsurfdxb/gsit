import type { Metadata } from "next";
import CableRearrangement from "@/app/components/Cabling/CableRearrangement";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/cable-rearrangement-issue-fixing-and-maintenance") },
};

export default function Page() {
  return <CableRearrangement />;
}
