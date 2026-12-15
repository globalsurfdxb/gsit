import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { queueManagementSystem } from "@/app/components/ElvServices/data/queue-management-system";

export const metadata = elvMetadata(queueManagementSystem);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd(queueManagementSystem) }} />
    <ElvService page={queueManagementSystem} />
  </>
);

export default page;
