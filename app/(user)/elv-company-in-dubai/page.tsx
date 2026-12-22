import Index from "../../components/elv/Index";
import { elvCompanyMetadata, elvCompanyJsonLd } from "@/app/components/elv/seo";

export const metadata = elvCompanyMetadata;

const page = async () => {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvCompanyJsonLd() }} />
            <Index />
        </>
    );
};

export default page;
