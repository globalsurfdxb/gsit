import Index from "@/app/components/CctvEnvironment/Index";
import { hospitalCctvMetadata, hospitalCctvJsonLd } from "@/app/components/CctvEnvironment/seo/hospital-cctv-camera-system.seo";
import { data } from "@/app/components/CctvEnvironment/data/hospital-cctv-camera-system";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = hospitalCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hospitalCctvJsonLd() }} />
    <Index data={data} />
  </>
);

export default page;
