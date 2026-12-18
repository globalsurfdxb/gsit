import type { Metadata } from "next";
import Index from "../../components/elv/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/elv-company-in-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
