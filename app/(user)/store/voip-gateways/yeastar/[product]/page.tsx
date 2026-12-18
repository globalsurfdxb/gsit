import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/YeastarProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { yeastarGateways } from "@/app/components/YeastarProduct/products/gateways";
import { GATEWAYS } from "@/app/components/YeastarProduct/shared";
import { SITE, canonicalUrl } from "@/app/components/common/site";

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the gateways in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(yeastarGateways).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = yeastarGateways[product];
    if (!data) return {};
    const url = `${SITE}${GATEWAYS}/${data.slug}`;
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
    const data = yeastarGateways[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="Yeastar" />
            <Index data={data} />
        </>
    );
};

export default page;
