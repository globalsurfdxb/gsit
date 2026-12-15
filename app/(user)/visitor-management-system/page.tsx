import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { visitorManagementSystem } from "@/app/components/ElvServices/data/visitor-management-system";

export const metadata = elvMetadata(visitorManagementSystem);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd(visitorManagementSystem) }} />
    <ElvService page={visitorManagementSystem} />
  </>
);

export default page;
