import Index from "@/app/components/CyberSolutions/AiAgentsAutomation/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { aiAgentsAutomation } from "@/app/components/CyberSolutions/AiAgentsAutomation/data";

export const metadata = solutionMetadata(aiAgentsAutomation);

const page = () => <Index />;

export default page;
