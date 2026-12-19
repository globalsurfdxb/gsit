import type { Metadata } from "next";
import Index from "../../../components/CctvInstallationMaintenance/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/cctv-installation-and-maintenance") },
};

const page = async () => {
    return <Index />;
};

export default page;
