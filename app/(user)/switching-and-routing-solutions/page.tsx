import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { switchingAndRoutingSolutions } from "@/app/components/CyberSolutions/data/switching-and-routing-solutions";

export const metadata = solutionMetadata(switchingAndRoutingSolutions);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(switchingAndRoutingSolutions) }} />
    <CyberSolution page={switchingAndRoutingSolutions} />
  </>
);

export default page;
