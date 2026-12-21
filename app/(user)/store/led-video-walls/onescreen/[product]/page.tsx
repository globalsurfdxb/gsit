import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/CiscoProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { onescreenLedProducts } from "@/app/components/OneScreenProduct/products/led-index";
import { OS_LED_STORE } from "@/app/components/OneScreenProduct/products/shared";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { shareImage } from "@/app/components/OneScreenProduct/shareImage";

const BASE = `${SITE}${OS_LED_STORE}`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(onescreenLedProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = onescreenLedProducts[product];
    if (!data) return {};
    const url = `${BASE}/${data.slug}`;
    const images = await shareImage(data);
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
            images,
        },
        twitter: { card: "summary_large_image", images },
    };
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = onescreenLedProducts[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="OneScreen" />
            <Index data={data} />
        </>
    );
};

export default page;
