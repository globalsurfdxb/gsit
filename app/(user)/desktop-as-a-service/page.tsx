import Index from "@/app/components/CyberSolutions/DesktopAsAService/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { desktopAsAService } from "@/app/components/CyberSolutions/DesktopAsAService/data";

export const metadata = solutionMetadata(desktopAsAService);

const page = () => <Index />;

export default page;
