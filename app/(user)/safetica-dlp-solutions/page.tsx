import Index from "@/app/components/SecurityPartners/Index";
import { securityMetadata, securityJsonLd } from "@/app/components/SecurityPartners/metadata";
import { safeticaDlpSolutions as data } from "@/app/components/SecurityPartners/data/safetica-dlp-solutions";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata = securityMetadata(data);

const jsonLd = securityJsonLd(data, { name: "Safetica DLP in Dubai", serviceType: "Data loss prevention software supply, deployment and managed support" });

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index data={data} />
    </>
);

export default page;
