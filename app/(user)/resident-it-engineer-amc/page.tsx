import type { Metadata } from "next";
import Index from "../../components/ResidentItEngineerAmc/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/resident-it-engineer-amc") },
};

const page = async () => {
    return <Index />;
};

export default page;
