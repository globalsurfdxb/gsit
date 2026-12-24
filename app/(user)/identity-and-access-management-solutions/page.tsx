import Index from "@/app/components/IdentityAccessManagement/Index";
import { identityAccessManagementMetadata, identityAccessManagementJsonLd, identityAccessManagementViewport } from "@/app/components/IdentityAccessManagement/seo";

export const metadata = identityAccessManagementMetadata;
export const viewport = identityAccessManagementViewport;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: identityAccessManagementJsonLd() }} />
    <Index />
  </>
);

export default page;
