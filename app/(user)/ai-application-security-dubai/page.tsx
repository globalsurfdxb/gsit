import Index from "@/app/components/CyberSolutions/AiApplicationSecurityDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { aiApplicationSecurity } from "@/app/components/CyberSolutions/AiApplicationSecurityDubai/data";

export const metadata = solutionMetadata(aiApplicationSecurity);

const page = () => <Index />;

export default page;
