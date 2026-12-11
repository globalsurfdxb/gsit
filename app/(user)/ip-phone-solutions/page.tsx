import CyberSolution from "@/app/components/CyberSolutions/Index";
import { solutionJsonLd, solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { ipPhoneSolutions } from "@/app/components/CyberSolutions/data/ip-phone-solutions";

export const metadata = solutionMetadata(ipPhoneSolutions);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(ipPhoneSolutions) }} />
    <CyberSolution page={ipPhoneSolutions} />
  </>
);

export default page;
