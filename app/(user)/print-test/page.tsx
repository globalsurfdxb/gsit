import type { Metadata } from "next";
import Index from "../../components/PrintTest/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/print-test") },
};

const page = async () => {
    return <Index />;
};

export default page;
