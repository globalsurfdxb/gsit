import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { intercomSystems } from "@/app/components/CyberSolutions/data/intercom-systems";

export const metadata = solutionMetadata(intercomSystems);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(intercomSystems) }} />
    <CyberSolution page={intercomSystems} />
  </>
);

export default page;
