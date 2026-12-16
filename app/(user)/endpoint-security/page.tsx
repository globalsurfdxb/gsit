import Index from "@/app/components/CyberSolutions/EndpointSecurity/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { endpointSecurity } from "@/app/components/CyberSolutions/EndpointSecurity/data";

export const metadata = solutionMetadata(endpointSecurity);

const page = () => <Index />;

export default page;
