import Index from "@/app/components/CyberSolutions/CloudPbxDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { cloudPbxDubai } from "@/app/components/CyberSolutions/CloudPbxDubai/data";

export const metadata = solutionMetadata(cloudPbxDubai);

const page = () => <Index />;

export default page;
