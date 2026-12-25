import Index from "@/app/components/IdentityAccessManagement/Index";
import { identityAccessManagementMetadata, identityAccessManagementJsonLd, identityAccessManagementViewport } from "@/app/components/IdentityAccessManagement/seo";

// Head tags and JSON-LD from ../components/IdentityAccessManagement/seo.ts; the share image follows the banner
export const generateMetadata = identityAccessManagementMetadata;
export const viewport = identityAccessManagementViewport;

export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: await identityAccessManagementJsonLd() }} />
      <Index />
    </>
  );
}
