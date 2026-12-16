import Index from "@/app/components/ItOutsourcingDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { itOutsourcingDubai as page } from "@/app/components/ItOutsourcingDubai/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_;
