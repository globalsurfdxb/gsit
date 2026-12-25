import Index from "../../components/WiFiSolutions/Index";
import { wifiSolutionsMetadata, wifiSolutionsJsonLd } from "@/app/components/WiFiSolutions/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = wifiSolutionsMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: wifiSolutionsJsonLd() }}
    />
    <Index />
  </>
);

export default page;
