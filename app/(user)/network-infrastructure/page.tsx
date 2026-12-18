import type { Metadata } from "next";
import Index from "../../components/NetworkInfrastructure/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/network-infrastructure") },
};

const page = async () => {
    return <Index />;
};

export default page;
