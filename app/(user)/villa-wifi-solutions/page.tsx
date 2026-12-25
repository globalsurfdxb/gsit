import Index from "@/app/components/CyberSolutions/LargeHomeWifiSolutions/Index";
import {
  largeHomeWifiSolutionsMetadata,
  largeHomeWifiSolutionsJsonLd,
} from "@/app/components/CyberSolutions/LargeHomeWifiSolutions/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = largeHomeWifiSolutionsMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: largeHomeWifiSolutionsJsonLd() }}
    />
    <Index />
  </>
);

export default page;
