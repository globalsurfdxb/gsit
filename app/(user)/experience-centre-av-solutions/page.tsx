import type { Metadata } from "next";
import Index from "@/app/components/ExperienceCentreAv/Index";

export const metadata: Metadata = {
    title: "Experience Centre AV Solutions in Dubai | GS IT",
    description:
        "Experience centre AV solutions in Dubai. GS IT designs, programs and supports showroom and experience centre AV, with the cabling, network and security behind it.",
};

const page = () => {
    return <Index />;
};

export default page;
