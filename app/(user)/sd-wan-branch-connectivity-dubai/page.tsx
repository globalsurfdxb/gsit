import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { sdWanBranchConnectivityDubai } from "@/app/components/CyberSolutions/data/sd-wan-branch-connectivity-dubai";

export const metadata = solutionMetadata(sdWanBranchConnectivityDubai);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(sdWanBranchConnectivityDubai) }} />
    <CyberSolution page={sdWanBranchConnectivityDubai} />
  </>
);

export default page;
