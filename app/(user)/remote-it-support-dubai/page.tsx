import type { Metadata } from "next";
import Index from "../../components/RemoteITSupportAmc/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/remote-it-support-dubai") },
};

const page = async () => {
    return <Index />;
};

export default page;
