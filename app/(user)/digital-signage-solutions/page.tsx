import type { Metadata } from "next";
import Index from "../../components/DigitalSignageSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/digital-signage-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
