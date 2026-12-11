import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { cloudFirewall } from "@/app/components/CyberSolutions/data/cloud-firewall";

export const metadata = solutionMetadata(cloudFirewall);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(cloudFirewall) }} />
    <CyberSolution page={cloudFirewall} />
  </>
);

export default page;
