import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { accessControlSystems } from "@/app/components/ElvServices/data/access-control-systems";

export const metadata = elvMetadata(accessControlSystems);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd(accessControlSystems) }} />
    <ElvService page={accessControlSystems} />
  </>
);

export default page;
