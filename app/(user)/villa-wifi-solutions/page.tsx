import Index from "@/app/components/CyberSolutions/LargeHomeWifiSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { largeHomeWifiSolutions } from "@/app/components/CyberSolutions/LargeHomeWifiSolutions/data";

export const metadata = solutionMetadata(largeHomeWifiSolutions);

const page = () => <Index />;

export default page;
