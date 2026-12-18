import type { Metadata } from "next";
import Index from "../../components/WiFiSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/wi-fi-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
