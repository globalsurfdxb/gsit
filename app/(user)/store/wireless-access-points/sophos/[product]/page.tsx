import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/SophosProduct/Index";
import SophosJsonLd from "@/app/components/SophosProduct/JsonLd";
import { sophosApProducts } from "@/app/components/SophosProduct/products/ap-index";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const BASE = `${SITE}/store/wireless-access-points/sophos`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(sophosApProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = sophosApProducts[product];
    if (!data) return {};
    const url = `${BASE}/${data.slug}`;
    return {
        title: data.seo.title,
        description: data.seo.description,
        alternates: { canonical: canonicalUrl(url) },
        openGraph: {
            type: "website",
            siteName: "GS IT",
            url,
            title: data.seo.title,
            description: data.seo.description,
            images: [`${SITE}${data.image}`],
        },
    };
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = sophosApProducts[product];
    if (!data) notFound();

    return (
        <>
            <SophosJsonLd data={data} url={`${BASE}/${data.slug}`} />
            <Index data={data} />
        </>
    );
};

export default page;
