import Index from "@/app/components/CyberSolutions/HospitalityWifiSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { hospitalityWifiSolutions } from "@/app/components/CyberSolutions/HospitalityWifiSolutions/data";

export const metadata = solutionMetadata(hospitalityWifiSolutions);

const page = () => <Index />;

export default page;
