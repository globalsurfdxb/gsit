import type { Metadata } from "next";
import Index from "@/app/components/SwitchingRouting/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/switching-routing") },
};

const page = async () => {
    return <Index />;
};

export default page;
