import type { Metadata } from "next";
import Index from "@/app/components/AuditoriumAvSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/auditorium-solutions") },
    title: "Auditorium AV Solutions in Dubai | GS IT",
    description:
        "Auditorium AV solutions in Dubai from GS IT. Sound, displays, cameras, streaming and stage control sized to your seating, so every seat hears and sees clearly.",
};

const page = async () => {
    return <Index />;
};

export default page;
