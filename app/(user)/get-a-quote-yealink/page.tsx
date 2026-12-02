import type { Metadata } from "next";
import RequestPage from "@/app/components/YealinkRequest/RequestPage";
import { quotePage } from "@/app/components/YealinkRequest/data";

export const metadata: Metadata = {
    title: "Get a Yealink Quote in Dubai | GS IT",
    description:
        "Get a quote for Yealink video conferencing, headsets, IP phones and accessories from GS IT, an authorized Yealink Gold partner in Dubai.",
};

const page = () => {
    return <RequestPage data={quotePage} />;
};

export default page;
