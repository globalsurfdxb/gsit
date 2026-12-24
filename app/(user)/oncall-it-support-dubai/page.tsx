import Index from "@/app/components/OnCallItSupportDubai/Index";
import { onCallItSupportMetadata, onCallItSupportJsonLd } from "@/app/components/OnCallItSupportDubai/seo";

export const metadata = onCallItSupportMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: onCallItSupportJsonLd() }} />
    <Index />
  </>
);

export default page;
