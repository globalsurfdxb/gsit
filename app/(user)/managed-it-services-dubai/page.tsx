import Index from "@/app/components/ManagedItServicesDubai/Index";
import { managedItServicesDubaiMetadata, managedItServicesDubaiJsonLd } from "@/app/components/ManagedItServicesDubai/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = managedItServicesDubaiMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: managedItServicesDubaiJsonLd() }} />
    <Index />
  </>
);

export default page;
