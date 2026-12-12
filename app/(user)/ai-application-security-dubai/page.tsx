import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { aiApplicationSecurity } from "@/app/components/CyberSolutions/data/ai-application-security-dubai";

export const metadata = solutionMetadata(aiApplicationSecurity);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(aiApplicationSecurity) }} />
    <CyberSolution page={aiApplicationSecurity} />
  </>
);

export default page;
