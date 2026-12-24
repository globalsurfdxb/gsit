import Index from "@/app/components/NetworkInfrastructure/Index";
import { networkSolutionsMetadata, networkSolutionsJsonLd } from "@/app/components/NetworkInfrastructure/seo";

export const generateMetadata = networkSolutionsMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: networkSolutionsJsonLd() }} />
    <Index />
  </>
);

export default page;
