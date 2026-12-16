import Index from "@/app/components/CyberSolutions/NextGenerationFirewall/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { nextGenerationFirewall } from "@/app/components/CyberSolutions/NextGenerationFirewall/data";

export const metadata = solutionMetadata(nextGenerationFirewall);

const page = () => <Index />;

export default page;
