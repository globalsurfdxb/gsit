import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { nextGenerationFirewall } from "@/app/components/CyberSolutions/data/next-generation-firewall";

export const metadata = solutionMetadata(nextGenerationFirewall);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(nextGenerationFirewall) }} />
    <CyberSolution page={nextGenerationFirewall} />
  </>
);

export default page;
