import Index from "@/app/components/CyberSolutions/HospitalityWifiSolutions/Index";
import {
  hospitalityWifiSolutionsMetadata,
  hospitalityWifiSolutionsJsonLd,
} from "@/app/components/CyberSolutions/HospitalityWifiSolutions/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = hospitalityWifiSolutionsMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: hospitalityWifiSolutionsJsonLd() }}
    />
    <Index />
  </>
);

export default page;
