import Index from "@/app/components/ItRelocation/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { itRelocation as page } from "@/app/components/ItRelocation/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_;
