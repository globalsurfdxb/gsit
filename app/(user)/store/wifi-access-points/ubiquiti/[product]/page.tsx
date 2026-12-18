import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/UbiquitiProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { ubiquitiWifiProducts } from "@/app/components/UbiquitiProduct/products";
import { STORE } from "@/app/components/UbiquitiProduct/shared";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const BASE = `${SITE}${STORE}`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(ubiquitiWifiProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = ubiquitiWifiProducts[product];
    if (!data) return {};
    const url = `${BASE}/${data.slug}`;
    const image = `${SITE}${data.image}`;
    const title = data.seo.ogTitle ?? data.seo.title;
    const description = data.seo.ogDescription ?? data.seo.description;
    return {
        title: data.seo.title,
        description: data.seo.description,
        alternates: { canonical: canonicalUrl(url) },
        openGraph: {
            type: "website",
            siteName: "GS IT",
            locale: "en_AE",
            url,
            title,
            description,
            images: [{ url: image, width: 1280, height: 840, alt: data.seo.imageAlt ?? data.name }],
        },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = ubiquitiWifiProducts[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="Ubiquiti" />
            <Index data={data} />
        </>
    );
};

export default page;
