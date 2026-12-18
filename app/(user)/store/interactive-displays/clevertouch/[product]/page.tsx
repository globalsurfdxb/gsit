import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/CiscoProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { clevertouchProducts } from "@/app/components/ClevertouchProduct/products";
import { CT_STORE } from "@/app/components/ClevertouchProduct/products/shared";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const BASE = `${SITE}${CT_STORE}`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(clevertouchProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = clevertouchProducts[product];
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
            title: data.seo.ogTitle ?? data.seo.title,
            description: data.seo.ogDescription ?? data.seo.description,
            images: data.image ? [`${SITE}${data.image}`] : undefined,
        },
        twitter: { card: "summary_large_image" },
    };
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = clevertouchProducts[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="Clevertouch" />
            <Index data={data} />
        </>
    );
};

export default page;
