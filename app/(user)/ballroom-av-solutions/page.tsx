import type { Metadata } from "next";
import Index from "@/app/components/BallroomAvSolutions/Index";

export const metadata: Metadata = {
    title: "Ballroom AV Solutions in Dubai | GS IT",
    description:
        "Ballroom AV solutions in Dubai from GS IT: LED screens, projection, zoned speech-first audio and room combining for galas, banquets and formal events.",
};

const page = async () => {
    return <Index />;
};

export default page;
