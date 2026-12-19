import Index from "@/app/components/ResidentOnsiteEngineersDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { residentOnsiteEngineers as page } from "@/app/components/ResidentOnsiteEngineersDubai/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_;
