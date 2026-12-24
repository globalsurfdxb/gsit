import Index from "@/app/components/CctvEnvironment/Index";
import { schoolsCctvMetadata, schoolsCctvJsonLd } from "@/app/components/CctvEnvironment/seo/cctv-for-schools-and-educational-institutions.seo";
import { data } from "@/app/components/CctvEnvironment/data/cctv-for-schools-and-educational-institutions";

export const metadata = schoolsCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schoolsCctvJsonLd() }} />
    <Index data={data} />
  </>
);

export default page;
