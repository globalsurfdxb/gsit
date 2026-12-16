import Index from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { webApplicationFirewall } from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/data";

export const metadata = solutionMetadata(webApplicationFirewall);

const page = () => <Index />;

export default page;
