import type { Metadata } from "next";
import Index from "../../components/IptvHospitality/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/iptv-for-hospitality") },
};

const page = async () => {
    return <Index />;
};

export default page;
