import Index from "@/app/components/XdrSolutions/Index";
import { xdrSolutionsMetadata, xdrSolutionsJsonLd } from "@/app/components/XdrSolutions/seo";

export const metadata = xdrSolutionsMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: xdrSolutionsJsonLd() }} />
    <Index />
  </>
);

export default page;
