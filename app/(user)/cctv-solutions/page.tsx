import type { Metadata } from "next";
import Index from "@/app/components/CctvSolutions/Index";

export const metadata: Metadata = {
    title: "CCTV Company in Dubai | CCTV Solutions & Installation | GS IT",
    description:
        "CCTV company in Dubai. GS IT designs, supplies and installs CCTV systems with cameras, recording, network and VMS, and SIRA compliance where your site needs it.",
};

const page = () => {
    return <Index />;
};

export default page;
