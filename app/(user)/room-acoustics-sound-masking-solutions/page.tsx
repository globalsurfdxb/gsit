import type { Metadata } from "next";
import Index from "@/app/components/RoomAcousticsSoundMasking/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/room-acoustics-sound-masking-solutions") },
    title: "Room Acoustics & Sound Masking Solutions in Dubai | GS IT",
    description:
        "Room acoustic treatment and sound masking solutions in Dubai. GS IT designs quieter offices, meeting rooms and open workspaces with better speech privacy.",
};

const page = () => {
    return <Index />;
};

export default page;
