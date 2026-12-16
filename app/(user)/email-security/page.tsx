import Index from "@/app/components/CyberSolutions/EmailSecurity/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { emailSecurity } from "@/app/components/CyberSolutions/EmailSecurity/data";

export const metadata = solutionMetadata(emailSecurity);

const page = () => <Index />;

export default page;
