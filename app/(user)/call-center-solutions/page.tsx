import Index from "@/app/components/CyberSolutions/CallCenterSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { callCenterSolutions } from "@/app/components/CyberSolutions/CallCenterSolutions/data";

// Backup page: override the data's "index, follow" so it stays out of search results
export const metadata = { ...solutionMetadata(callCenterSolutions), robots: { index: false } };

const page = () => <Index />;

export default page;
