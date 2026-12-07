import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { emailSecurity } from "@/app/components/CyberSolutions/data/email-security";

export const metadata = solutionMetadata(emailSecurity);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(emailSecurity) }} />
    <CyberSolution page={emailSecurity} />
  </>
);

export default page;
