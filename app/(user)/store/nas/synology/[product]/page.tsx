import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/SynologyProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { synologyProducts } from "@/app/components/SynologyProduct/products";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";

const BASE = `${SITE}/store/nas/synology`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(synologyProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = synologyProducts[product];
    if (!data) return {};
    const url = `${BASE}/${data.slug}`;
    const { title, description } = data.seo;
    // The main product photo doubles as the social card
    const image = `${SITE}${data.image}`;
    return {
        title,
        description,
        alternates: { canonical: canonicalUrl(url) },
        robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
        openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url, title, description, images: [{ url: image, alt: data.name }] },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = synologyProducts[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="Synology" />
            <Index data={data} />
        </>
    );
};

export default page;
