import Index from "@/app/components/CyberSolutions/SdWanBranchConnectivityDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { sdWanBranchConnectivityDubai } from "@/app/components/CyberSolutions/SdWanBranchConnectivityDubai/data";

export const metadata = solutionMetadata(sdWanBranchConnectivityDubai);

const page = () => <Index />;

export default page;
