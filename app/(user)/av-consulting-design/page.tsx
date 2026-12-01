import type { Metadata } from "next";
import Index from "@/app/components/AvConsultingDesign/Index";

export const metadata: Metadata = {
    title: "AV Consulting & Design Services in Dubai | GS IT",
    description:
        "GS IT’s audio-visual consulting services plan AV environments around your spaces, people, existing IT and long-term objectives, with a clear design approved in drawings before any equipment is bought.",
};

const page = async () => {
    return <Index />;
};

export default page;
