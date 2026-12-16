import Index from "@/app/components/CyberSolutions/MicrosoftTeamsDirectRoutingDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { microsoftTeamsDirectRouting } from "@/app/components/CyberSolutions/MicrosoftTeamsDirectRoutingDubai/data";

export const metadata = solutionMetadata(microsoftTeamsDirectRouting);

const page = () => <Index />;

export default page;
