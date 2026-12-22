import Index from "@/app/components/CyberSolutions/WebHosting/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { webHosting } from "@/app/components/CyberSolutions/WebHosting/data";

export const metadata = solutionMetadata(webHosting);

const page = () => <Index />;

export default page;
