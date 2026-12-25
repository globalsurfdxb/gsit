import Index from "../../components/ItAmcDubai/Index";
import { itAmcMetadata, itAmcJsonLd } from "../../components/ItAmcDubai/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = itAmcMetadata;

const page = async () => {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: itAmcJsonLd() }} />
            <Index />
        </>
    );
};

export default page;
