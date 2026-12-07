import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { deviceManagement } from "@/app/components/CyberSolutions/data/device-management-solutions";

export const metadata = solutionMetadata(deviceManagement);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(deviceManagement) }} />
    <CyberSolution page={deviceManagement} />
  </>
);

export default page;
