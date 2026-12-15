import ElvService from "@/app/components/ElvServices/Index";
import { elvJsonLd, elvMetadata } from "@/app/components/ElvServices/seo";
import { aiVideoAnalyticsAnpr } from "@/app/components/ElvServices/data/ai-video-analytics-anpr";

export const metadata = elvMetadata(aiVideoAnalyticsAnpr);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: elvJsonLd(aiVideoAnalyticsAnpr) }} />
    <ElvService page={aiVideoAnalyticsAnpr} />
  </>
);

export default page;
