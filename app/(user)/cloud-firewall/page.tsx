import Index from "@/app/components/CyberSolutions/CloudFirewall/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { cloudFirewall } from "@/app/components/CyberSolutions/CloudFirewall/data";

export const metadata = solutionMetadata(cloudFirewall);

const page = () => <Index />;

export default page;
