import Index from "@/app/components/SophosCategory/Index";
import { sophosCategoryMetadata, sophosCategoryJsonLd } from "@/app/components/SophosCategory/metadata";
import { sophosEmailCategory as data } from "@/app/components/SophosCategory/data/sophos-email-security";

export const metadata = sophosCategoryMetadata(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sophosCategoryJsonLd(data) }} />
        <Index data={data} />
    </>
);

export default page;
