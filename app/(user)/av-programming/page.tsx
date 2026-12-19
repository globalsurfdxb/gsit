import Index from "@/app/components/AvProgramming/Index";
import { avProgrammingMetadata, avProgrammingJsonLd } from "@/app/components/AvProgramming/seo";

export const metadata = avProgrammingMetadata;

const page = async () => {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: avProgrammingJsonLd() }} />
            <Index />
        </>
    );
};

export default page;
