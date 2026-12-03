import type { Metadata } from "next";
import Index from "@/app/components/ItRelocation/Index";

export const metadata: Metadata = {
    title: "Office IT Relocation Services in Dubai | GS IT",
    description:
        "Office IT relocation services in Dubai. GS IT plans, moves, reconnects and tests your servers, network and workstations, with after-hours cutovers and full documentation.",
};

const page = () => {
    return <Index />;
};

export default page;
