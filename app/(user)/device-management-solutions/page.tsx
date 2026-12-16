import Index from "@/app/components/CyberSolutions/DeviceManagementSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { deviceManagement } from "@/app/components/CyberSolutions/DeviceManagementSolutions/data";

export const metadata = solutionMetadata(deviceManagement);

const page = () => <Index />;

export default page;
