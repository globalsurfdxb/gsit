import type { Metadata } from "next";
import FiberOpticSplicing from "@/app/components/Cabling/FiberOpticSplicing";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/optic-fiber-splicing") },
};

export default function Page() {
  return <FiberOpticSplicing />;
}
