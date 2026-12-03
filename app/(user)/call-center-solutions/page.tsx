import type { Metadata } from "next";
import Index from "@/app/components/CallCenterSolutions/Index";

export const metadata: Metadata = {
    title: "Call Center Solutions in Dubai | GS IT",
    description:
        "Call center solutions in Dubai. GS IT sets up intelligent call routing, omnichannel customer communication and real-time agent support for UAE businesses.",
};

const page = () => {
    return <Index />;
};

export default page;
