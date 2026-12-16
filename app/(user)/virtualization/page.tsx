import Index from "@/app/components/CyberSolutions/Virtualization/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { virtualization } from "@/app/components/CyberSolutions/Virtualization/data";

export const metadata = solutionMetadata(virtualization);

const page = () => <Index />;

export default page;
