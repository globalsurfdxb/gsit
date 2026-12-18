import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/SophosProduct/Index";
import SophosJsonLd from "@/app/components/SophosProduct/JsonLd";
import { sophosFirewallProducts } from "@/app/components/SophosProduct/products/firewall-index";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const BASE = `${SITE}/store/next-generation-firewall-products/sophos`;

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(sophosFirewallProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = sophosFirewallProducts[product];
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
    const data = sophosFirewallProducts[product];
    if (!data) notFound();

    return (
        <>
            <SophosJsonLd data={data} url={`${BASE}/${data.slug}`} />
            <Index data={data} />
        </>
    );
};

export default page;
