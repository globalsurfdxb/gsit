import Index from "@/app/components/PrivilegedAccessManagement/Index";
import { privilegedAccessManagementMetadata, privilegedAccessManagementJsonLd, privilegedAccessManagementViewport } from "@/app/components/PrivilegedAccessManagement/seo";

export const metadata = privilegedAccessManagementMetadata;
export const viewport = privilegedAccessManagementViewport;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: privilegedAccessManagementJsonLd() }} />
    <Index />
  </>
);

export default page;
