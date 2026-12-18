import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/NeatProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { neatProducts } from "@/app/components/NeatProduct/products";
import { NEAT_STORE } from "@/app/components/NeatProduct/shared";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const BASE = `${SITE}${NEAT_STORE}`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(neatProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = neatProducts[product];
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
    const data = neatProducts[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="Neat" />
            <Index data={data} />
        </>
    );
};

export default page;
