import Index from "@/app/components/CyberSolutions/SdWanBranchConnectivityDubai/Index";
import {
  sdWanBranchConnectivityDubaiMetadata,
  sdWanBranchConnectivityDubaiJsonLd,
} from "@/app/components/CyberSolutions/SdWanBranchConnectivityDubai/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = sdWanBranchConnectivityDubaiMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sdWanBranchConnectivityDubaiJsonLd() }}
    />
    <Index />
  </>
);

export default page;
