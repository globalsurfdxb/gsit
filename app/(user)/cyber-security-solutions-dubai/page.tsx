import type { Metadata } from "next";
import Index from "../../components/CyberSecurity/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/cyber-security-solutions-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
