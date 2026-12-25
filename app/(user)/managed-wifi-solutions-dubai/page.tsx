import Index from "@/app/components/CyberSolutions/ManagedWifiSolutionsDubai/Index";
import {
  managedWifiSolutionsDubaiMetadata,
  managedWifiSolutionsDubaiJsonLd,
} from "@/app/components/CyberSolutions/ManagedWifiSolutionsDubai/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = managedWifiSolutionsDubaiMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: managedWifiSolutionsDubaiJsonLd() }}
    />
    <Index />
  </>
);

export default page;
