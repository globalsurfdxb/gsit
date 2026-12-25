import Index from "../../components/ItAmcDubai/Index";
import { itAmcMetadata, itAmcJsonLd } from "../../components/ItAmcDubai/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = itAmcMetadata;

const page = async () => {
    return (
        <>
            {itAmcJsonLd().map((json, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
            ))}
            <Index />
        </>
    );
};

export default page;
