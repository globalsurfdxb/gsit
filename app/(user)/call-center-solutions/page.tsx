import type { Metadata } from "next";
import Index from "@/app/components/CallCenterSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/call-center-solutions") },
    title: "Call Center Solutions in Dubai | GS IT",
    description:
        "Call center solutions in Dubai. GS IT sets up intelligent call routing, omnichannel customer communication and real-time agent support for UAE businesses.",
};

const page = () => {
    return <Index />;
};

export default page;
