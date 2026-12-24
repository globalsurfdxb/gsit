import Index from "../../components/IptvSolutions/Index";
import { iptvDubaiMetadata, iptvDubaiJsonLd } from "@/app/components/IptvSolutions/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = iptvDubaiMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: iptvDubaiJsonLd() }} />
    <Index />
  </>
);

export default page;
