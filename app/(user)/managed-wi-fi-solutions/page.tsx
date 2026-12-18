import type { Metadata } from "next";
import Index from "../../components/ManagedWifiSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/managed-wi-fi-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
