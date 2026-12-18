import type { Metadata } from "next";
import Index from "../../components/ServerAndStorage/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/server-and-storage") },
};

const page = async () => {
    return <Index />;
};

export default page;
