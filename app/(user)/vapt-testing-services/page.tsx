import Index from "@/app/components/CyberServices/Index";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";
import json from "@/app/components/CyberServices/data/vapt-testing-services.json";

// fillPortfolio fills the {phone} / {phone_href} tokens in the JSON
const data = fillPortfolio(json) as unknown as CyberPageData;

export const metadata = cyberMetadata(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cyberJsonLd(data) }} />
        <Index data={data} />
    </>
);

export default page;
