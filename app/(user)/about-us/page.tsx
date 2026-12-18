import type { Metadata } from "next";
import Index from "../../components/AboutUs/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/about-us") },
};

const page = async () => {
    return <Index />;
};

export default page;
