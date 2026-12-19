import type { Metadata } from "next";
import Index from "@/app/components/TownhallSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/townhall-av-solutions") },
    title: "Corporate Townhall AV Solutions Dubai",
    description:
        "Corporate townhall AV solutions in Dubai from GS IT. We design, install and support townhall audio, displays, cameras and streaming so every office hears and sees leadership clearly.",
};

const page = async () => {
    return <Index />;
};

export default page;
