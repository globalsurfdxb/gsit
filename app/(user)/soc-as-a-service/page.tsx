import Index from "@/app/components/SocAsAService/Index";
import { socAsAServiceMetadata, socAsAServiceJsonLd } from "@/app/components/SocAsAService/seo";

export const metadata = socAsAServiceMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: socAsAServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
