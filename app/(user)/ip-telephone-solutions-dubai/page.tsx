import type { Metadata } from "next";
import Index from "../../components/IpPhone/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/ip-telephone-solutions-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
