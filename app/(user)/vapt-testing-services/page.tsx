import Index from "@/app/components/VaptTestingServices/Index";
import { vaptTestingServicesMetadata, vaptTestingServicesJsonLd } from "@/app/components/VaptTestingServices/seo";

export const metadata = vaptTestingServicesMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: vaptTestingServicesJsonLd() }} />
    <Index />
  </>
);

export default page;
