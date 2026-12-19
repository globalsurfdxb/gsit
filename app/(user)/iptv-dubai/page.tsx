import type { Metadata } from "next";
import Index from "../../components/IptvSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/iptv-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
