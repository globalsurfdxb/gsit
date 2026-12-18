import type { Metadata } from "next";
import Index from "../../components/YealinkVideoConferencing/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-video-conferencing-systems") },
    title: "Yealink Video Conferencing Solutions in Dubai | GS IT",
    description:
        "Yealink video conferencing in Dubai: MeetingBars, Teams Rooms and Zoom Rooms kits, USB cameras and displays. Supplied, installed and supported by GS IT, a Yealink Gold partner.",
     
};

const page = async () => {
    return <Index />;
};

export default page;
