 
import type { Metadata } from "next";
import Index from "../../components/CiscoFirewallProducts/Index";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/faqSchema";
import { faqHeaderData } from "@/app/components/CiscoFirewallProducts/data";

const TITLE = "Cisco Firewall Solutions in Dubai | GS IT";
const DESCRIPTION =
    "Cisco Secure Firewall appliances in Dubai with intrusion prevention, application control and VPN in one device. Sized, installed and supported by GS IT.";
// Share image: the page's mobile banner
const OG_IMAGE = `${SITE}/assets/images/cisco/cisco-firewall-solutions/mob-banner.jpeg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/cisco-firewall-products") },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: canonicalUrl("/cisco-firewall-products"),
        images: [
            {
                url: OG_IMAGE,
                secureUrl: OG_IMAGE,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Stack of three Cisco Secure Firewall appliances on an office desk",
            },
        ],
    },
};

const page = async () => {
    return (
        <>
            {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqPageJsonLd("/cisco-firewall-products", faqHeaderData.faqData) }} />
            <Index />
        </>
    );
};

export default page;
