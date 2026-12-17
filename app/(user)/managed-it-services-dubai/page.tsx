import Index from "@/app/components/ManagedItServicesDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { managedItServicesDubai as page } from "@/app/components/ManagedItServicesDubai/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_; 
