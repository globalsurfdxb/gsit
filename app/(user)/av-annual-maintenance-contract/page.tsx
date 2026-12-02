import type { Metadata } from "next";
import Index from "@/app/components/AvAnnualMaintenanceContract/Index";

export const metadata: Metadata = {
    title: "AV Annual Maintenance Contract in Dubai | GS IT",
    description:
        "GS IT provides comprehensive AV annual maintenance services in Dubai, ensuring seamless integration of audio, video, and control systems for all your meeting and presentation needs. Every room is tested before handover.",
};

const page = async () => {
    return <Index />;
};

export default page;
