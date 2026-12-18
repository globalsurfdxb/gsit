import type { Metadata } from "next";
import Index from "../../components/IptvForCruiseship/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/iptv-for-cruiseship") },
};

const page = async () => {
    return <Index />;
};

export default page;
