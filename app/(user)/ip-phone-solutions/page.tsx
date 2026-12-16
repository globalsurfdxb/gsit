import Index from "@/app/components/CyberSolutions/IpPhoneSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { ipPhoneSolutions } from "@/app/components/CyberSolutions/IpPhoneSolutions/data";

export const metadata = solutionMetadata(ipPhoneSolutions);

const page = () => <Index />;

export default page;
