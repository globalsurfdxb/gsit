import type { Metadata } from "next";
import Index from "@/app/components/ExperienceCentreAv/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/experience-centre-av-solutions") },
    title: "Experience Centre AV Solutions in Dubai | GS IT",
    description:
        "Experience centre AV solutions in Dubai. GS IT designs, programs and supports showroom and experience centre AV, with the cabling, network and security behind it.",
};

const page = () => {
    return <Index />;
};

export default page;
