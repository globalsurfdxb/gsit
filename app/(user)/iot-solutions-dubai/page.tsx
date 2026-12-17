import Index from "@/app/components/CyberSolutions/IotSolutionsDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { iotSolutionsDubai } from "@/app/components/CyberSolutions/IotSolutionsDubai/data";

export const metadata = solutionMetadata(iotSolutionsDubai);

const page = () => <Index />;

export default page;
