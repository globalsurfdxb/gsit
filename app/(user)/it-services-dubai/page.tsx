import Index from "@/app/components/ItServices/Index";
import { itServicesMetadata, itServicesJsonLd } from "@/app/components/ItServices/seo";

export const generateMetadata = itServicesMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: itServicesJsonLd() }} />
    <Index />
  </>
);

export default page;
