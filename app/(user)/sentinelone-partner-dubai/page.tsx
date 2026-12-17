import Index from "@/app/components/SecurityPartners/Index";
import { securityMetadata, securityJsonLd } from "@/app/components/SecurityPartners/metadata";
import { sentinelonePartnerDubai as data } from "@/app/components/SecurityPartners/data/sentinelone-partner-dubai";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata = securityMetadata(data);

const jsonLd = securityJsonLd(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index data={data} />
    </>
);

export default page;
