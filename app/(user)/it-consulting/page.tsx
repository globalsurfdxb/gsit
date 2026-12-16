import Index from "@/app/components/ItConsulting/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { itConsulting as page } from "@/app/components/ItConsulting/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_;
