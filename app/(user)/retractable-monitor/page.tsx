import Index from "@/app/components/CyberSolutions/RetractableMonitor/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { retractableMonitor } from "@/app/components/CyberSolutions/RetractableMonitor/data";

export const metadata = solutionMetadata(retractableMonitor);

const page = () => <Index />;

export default page;
