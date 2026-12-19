import type { Metadata } from "next";
import Index from "../../components/InteractiveDisplay/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/interactive-display-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
