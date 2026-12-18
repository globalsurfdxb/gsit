import type { Metadata } from "next";
import Index from "@/app/components/AvAnnualMaintenanceContract/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/av-annual-maintenance-contract") },
    title: "AV Annual Maintenance Contract in Dubai | GS IT",
    description:
        "GS IT provides comprehensive AV annual maintenance services in Dubai, ensuring seamless integration of audio, video, and control systems for all your meeting and presentation needs. Every room is tested before handover.",
};

const page = async () => {
    return <Index />;
};

export default page;
