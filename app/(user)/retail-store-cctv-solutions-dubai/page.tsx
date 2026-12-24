import Index from "@/app/components/CctvEnvironment/Index";
import { retailStoreCctvMetadata, retailStoreCctvJsonLd } from "@/app/components/CctvEnvironment/seo/retail-store-cctv-solutions-dubai.seo";
import { data } from "@/app/components/CctvEnvironment/data/retail-store-cctv-solutions-dubai";

export const metadata = retailStoreCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: retailStoreCctvJsonLd() }} />
    <Index data={data} />
  </>
);

export default page;
