import type { Metadata } from "next";
import Index from "../../components/DigitalKioskSolution/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/digital-kiosk-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
