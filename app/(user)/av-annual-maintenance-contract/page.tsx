import Index from "@/app/components/AvAnnualMaintenanceContract/Index";
import { avAmcMetadata, avAmcJsonLd } from "@/app/components/AvAnnualMaintenanceContract/seo";

export const metadata = avAmcMetadata;

const page = async () => {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: avAmcJsonLd() }} />
            <Index />
        </>
    );
};

export default page;
