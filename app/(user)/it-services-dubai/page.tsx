import type { Metadata } from "next";
import Index from "../../components/ItServices/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/it-services-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
