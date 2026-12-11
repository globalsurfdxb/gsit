import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { webApplicationFirewall } from "@/app/components/CyberSolutions/data/web-application-firewall-dubai";

export const metadata = solutionMetadata(webApplicationFirewall);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(webApplicationFirewall) }} />
    <CyberSolution page={webApplicationFirewall} />
  </>
);

export default page;
