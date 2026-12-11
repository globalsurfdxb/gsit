import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { managedWifiSolutionsDubai } from "@/app/components/CyberSolutions/data/managed-wifi-solutions-dubai";

export const metadata = solutionMetadata(managedWifiSolutionsDubai);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(managedWifiSolutionsDubai) }} />
    <CyberSolution page={managedWifiSolutionsDubai} />
  </>
);

export default page;
