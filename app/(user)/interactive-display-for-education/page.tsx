import Index from "@/app/components/CyberSolutions/InteractiveDisplayForEducation/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { interactiveDisplayForEducation } from "@/app/components/CyberSolutions/InteractiveDisplayForEducation/data";

export const metadata = solutionMetadata(interactiveDisplayForEducation);

const page = () => <Index />;

export default page;
