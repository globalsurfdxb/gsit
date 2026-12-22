import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/CiscoProduct/Index";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { huaweiSectionProducts } from "@/app/components/HuaweiProduct/products";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";

const BASE = `${SITE}/store/next-generation-firewall-products/huawei`;

// Huawei products in this store section (eKit and HiSecEngine)
const products = huaweiSectionProducts("next-generation-firewall-products");

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the products in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(products).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = products[product];
    if (!data) return {};
    const url = `${BASE}/${data.slug}`;
    const title = data.seo.ogTitle ?? data.seo.title;
    const description = data.seo.ogDescription ?? data.seo.description;
    // 1200 x 630 social card per product, e.g. /assets/images/huawei/og/og-huawei-ekitengine-ap371.jpg
    const ogImage = { url: `${SITE}/assets/images/huawei/og/og-huawei-${data.slug}.jpg`, width: 1200, height: 630, alt: `${data.name} from GS IT, Huawei partner in Dubai` };
    return {
        title: data.seo.title,
        description: data.seo.description,
        alternates: { canonical: canonicalUrl(url) },
        robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
        openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url, title, description, images: [ogImage] },
        twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
    };
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = products[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} brand="Huawei" />
            <Index data={data} />
        </>
    );
};

export default page;
