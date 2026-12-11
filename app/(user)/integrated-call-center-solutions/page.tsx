import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { callCenterSolutions } from "@/app/components/CyberSolutions/data/call-center-solutions";

export const metadata = solutionMetadata(callCenterSolutions);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(callCenterSolutions) }} />
    <CyberSolution page={callCenterSolutions} />
  </>
);

export default page;
