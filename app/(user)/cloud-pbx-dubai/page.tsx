import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { cloudPbxDubai } from "@/app/components/CyberSolutions/data/cloud-pbx-dubai";

export const metadata = solutionMetadata(cloudPbxDubai);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(cloudPbxDubai) }} />
    <CyberSolution page={cloudPbxDubai} />
  </>
);

export default page;
