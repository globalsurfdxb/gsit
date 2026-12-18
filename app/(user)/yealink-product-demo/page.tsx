import type { Metadata } from "next";
import RequestPage from "@/app/components/YealinkRequest/RequestPage";
import { demoPage } from "@/app/components/YealinkRequest/data";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-product-demo") },
    title: "Book a Yealink Product Demo in Dubai | GS IT",
    description:
        "Book a Yealink demo with GS IT, an authorized Yealink Gold partner in Dubai. See video conferencing, room control, headsets and phones working before you buy.",
};

const page = () => {
    return <RequestPage data={demoPage} />;
};

export default page;
