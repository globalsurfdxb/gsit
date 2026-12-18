import type { Metadata } from "next";
import Index from "../../components/WirelessPresentation/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/wireless-presentation") },
};

const page = async () => {
    return <Index />;
};

export default page;
