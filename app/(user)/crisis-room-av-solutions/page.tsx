import Index from "@/app/components/CrisisRoomAvSolutions/Index";
import { crisisRoomAvMetadata, crisisRoomAvJsonLd } from "@/app/components/CrisisRoomAvSolutions/seo";

export const generateMetadata = crisisRoomAvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crisisRoomAvJsonLd() }} />
    <Index />
  </>
);

export default page;
