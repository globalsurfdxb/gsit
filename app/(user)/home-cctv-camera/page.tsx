import Index from "@/app/components/CctvEnvironment/Index";
import { homeCctvMetadata, homeCctvJsonLd } from "@/app/components/CctvEnvironment/seo/home-cctv-camera.seo";
import { data } from "@/app/components/CctvEnvironment/data/home-cctv-camera";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = homeCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeCctvJsonLd() }} />
    <Index data={data} />
  </>
);

export default page;
