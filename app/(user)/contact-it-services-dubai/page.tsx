import type { Metadata } from "next";
import Index from "@/app/components/ContactUs/Index";
import { seo, PAGE_PATH } from "@/app/components/ContactUs/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const URL = `${SITE}${PAGE_PATH}`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: URL, title: seo.title, description: seo.description },
};

const page = () => (
    <>
        <Index />
    </>
);

export default page;
