import Index from "@/app/components/CyberSolutions/ManagedWifiSolutionsDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { managedWifiSolutionsDubai } from "@/app/components/CyberSolutions/ManagedWifiSolutionsDubai/data";

export const metadata = solutionMetadata(managedWifiSolutionsDubai);

const page = () => <Index />;

export default page;
