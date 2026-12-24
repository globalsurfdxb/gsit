import Index from "@/app/components/CctvEnvironment/Index";
import { warehouseCctvMetadata, warehouseCctvJsonLd } from "@/app/components/CctvEnvironment/seo/warehouse-cctv-surveillance-system.seo";
import { data } from "@/app/components/CctvEnvironment/data/warehouse-cctv-surveillance-system";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = warehouseCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: warehouseCctvJsonLd() }} />
    <Index data={data} />
  </>
);

export default page;
