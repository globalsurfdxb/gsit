import type { Metadata } from "next";
import Index from "../../components/BarcoProductDemo/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/barco-product-demo") },
    title: "Barco Product Demo",
    description:
        "",
};

const page = async () => {
    return <Index />;
};

export default page;
