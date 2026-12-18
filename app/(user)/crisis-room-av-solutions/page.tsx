import type { Metadata } from "next";
import Index from "../../components/CrisisRoomAv/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/crisis-room-av-solutions") },
    title: "Crisis Room AV Solutions in Dubai & UAE | GS IT",
    description:
        "Crisis room AV solutions in Dubai and the UAE from GS IT. We design and install video walls and conferencing with centralized control for faster crisis response.",
};

const page = async () => {
    return <Index />;
};

export default page;
