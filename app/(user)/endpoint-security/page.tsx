import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { endpointSecurity } from "@/app/components/CyberSolutions/data/endpoint-security";

export const metadata = solutionMetadata(endpointSecurity);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(endpointSecurity) }} />
    <CyberSolution page={endpointSecurity} />
  </>
);

export default page;
