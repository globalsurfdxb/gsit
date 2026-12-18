import type { Metadata } from "next";
import Index from "../../components/GamingZoneSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/gaming-zone-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
