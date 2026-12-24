import Index from "@/app/components/CommandControlCenterSolutions/Index";
import { commandControlCenterMetadata, commandControlCenterJsonLd } from "@/app/components/CommandControlCenterSolutions/seo";

export const generateMetadata = commandControlCenterMetadata;

const page = async () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: await commandControlCenterJsonLd() }} />
    <Index />
  </>
);

export default page;
