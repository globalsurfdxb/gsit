import Index from "@/app/components/CctvEnvironment/Index";
import { residentialBuildingCctvMetadata, residentialBuildingCctvJsonLd } from "@/app/components/CctvEnvironment/seo/residential-building-cctv-system.seo";
import { data } from "@/app/components/CctvEnvironment/data/residential-building-cctv-system";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = residentialBuildingCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: residentialBuildingCctvJsonLd() }} />
    <Index data={data} />
  </>
);

export default page;
