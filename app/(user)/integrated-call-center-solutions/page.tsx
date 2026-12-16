import Index from "@/app/components/CyberSolutions/CallCenterSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { callCenterSolutions } from "@/app/components/CyberSolutions/CallCenterSolutions/data";

export const metadata = solutionMetadata(callCenterSolutions);

const page = () => <Index />;

export default page;
