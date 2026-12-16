import Index from "@/app/components/OnCallItSupportDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { onCallItSupport as page } from "@/app/components/OnCallItSupportDubai/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_;
