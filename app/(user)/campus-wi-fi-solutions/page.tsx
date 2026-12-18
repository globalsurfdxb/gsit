import type { Metadata } from "next";
import Index from "../../components/CampusWiFiSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/campus-wi-fi-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
