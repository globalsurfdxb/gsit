import type { Metadata } from "next";
import Index from "../../components/ProjectionMapping/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/projection-mapping") },
};

const page = async () => {
    return <Index />;
};

export default page;
