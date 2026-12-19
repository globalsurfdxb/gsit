import type { Metadata } from "next";
import Index from "../../components/StructuredCabling/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/structured-cabling-company") },
};

const page = async () => {
    return <Index />;
};

export default page;
