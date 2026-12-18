import type { Metadata } from "next";
import Index from "@/app/components/BallroomAvSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/ballroom-av-solutions") },
    title: "Ballroom AV Solutions in Dubai | GS IT",
    description:
        "Ballroom AV solutions in Dubai from GS IT: LED screens, projection, zoned speech-first audio and room combining for galas, banquets and formal events.",
};

const page = async () => {
    return <Index />;
};

export default page;
