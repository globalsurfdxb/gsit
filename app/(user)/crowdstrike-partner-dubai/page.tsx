import Index from "@/app/components/SecurityPartners/Index";
import { securityMetadata, securityJsonLd } from "@/app/components/SecurityPartners/metadata";
import { crowdstrikePartnerDubai as data } from "@/app/components/SecurityPartners/data/crowdstrike-partner-dubai";

export const metadata = securityMetadata(data);

const jsonLd = securityJsonLd(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Index data={data} />
    </>
);

export default page;
