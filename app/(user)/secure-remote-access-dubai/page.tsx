import Index from "@/app/components/SecureRemoteAccess/Index";
import { secureRemoteAccessMetadata, secureRemoteAccessJsonLd, secureRemoteAccessViewport } from "@/app/components/SecureRemoteAccess/seo";

export const metadata = secureRemoteAccessMetadata;
export const viewport = secureRemoteAccessViewport;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: secureRemoteAccessJsonLd() }} />
    <Index />
  </>
);

export default page;
