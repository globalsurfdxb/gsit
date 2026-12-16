import Index from "@/app/components/CyberSolutions/SwitchingAndRoutingSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { switchingAndRoutingSolutions } from "@/app/components/CyberSolutions/SwitchingAndRoutingSolutions/data";

export const metadata = solutionMetadata(switchingAndRoutingSolutions);

const page = () => <Index />;

export default page;
