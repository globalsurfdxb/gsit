import type { Metadata } from "next";
import Index from "../../components/BarcoPartnerDubai/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/barco-partner-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
