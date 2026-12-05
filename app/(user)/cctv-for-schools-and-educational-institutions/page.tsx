import Index from "@/app/components/CctvEnvironment/Index";
import { envMetadata, ldScript } from "@/app/components/CctvEnvironment/seo";
import { data } from "@/app/components/CctvEnvironment/data/cctv-for-schools-and-educational-institutions";

export const metadata = envMetadata(data);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(data) }} />
    <Index data={data} />
  </>
);

export default page;
