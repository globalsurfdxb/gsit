import Index from "../../components/CampusWiFiSolutions/Index";
import {
  enterpriseWifiSolutionsMetadata,
  enterpriseWifiSolutionsJsonLd,
} from "@/app/components/CampusWiFiSolutions/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = enterpriseWifiSolutionsMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: enterpriseWifiSolutionsJsonLd() }}
    />
    <Index />
  </>
);

export default page;
