import Index from "@/app/components/CyberSolutions/IntercomSystems/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { intercomSystems } from "@/app/components/CyberSolutions/IntercomSystems/data";

export const metadata = solutionMetadata(intercomSystems);

const page = () => <Index />;

export default page;
