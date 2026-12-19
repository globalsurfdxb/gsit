import type { Metadata } from "next";
import Index from "../../components/NasStorage/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/nas-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
