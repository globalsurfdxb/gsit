import type { Metadata } from "next";
import Index from "../../components/PodcastRoomSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/podcast-room-av-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
