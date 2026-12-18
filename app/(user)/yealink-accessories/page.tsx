import type { Metadata } from "next";
import Index from "../../components/YealinkAccessories/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/yealink-accessories") },
    title: "Yealink Accessories Dubai | Microphones, Expansion Modules, Dongles | GS IT",
    description:
        "Popular Yealink accessories in Dubai: VCM35 and VCM36-W microphones, VCH51 Pro, EXP50 and EXP43 expansion modules, BT41 and WF50 dongles, RT30 DECT repeater and more. Supplied by GS IT.",
};

const page = async () => {
    return <Index />;
};

export default page;
