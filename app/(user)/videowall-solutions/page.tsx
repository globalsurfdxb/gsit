import type { Metadata } from "next";
import Index from "../../components/VideoWallSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/videowall-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
