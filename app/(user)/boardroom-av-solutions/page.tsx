import type { Metadata } from "next";
import Index from "@/app/components/BoardroomAvSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/boardroom-av-solutions") },
    title: "Boardroom AV Solutions in Dubai | GS IT",
    description:
        "Executive boardroom AV solutions in Dubai. GS IT designs, programs and supports displays, microphones, cameras and room control sized to your boardroom.",
};

const page = async () => {
    return <Index />;
};

export default page;
