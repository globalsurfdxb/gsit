import Index from "@/app/components/It247MonitoringNocDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { it247MonitoringNocDubai as page } from "@/app/components/It247MonitoringNocDubai/data";

export const metadata = managedItMetadata(page);

const page_ = () => <Index />;

export default page_;
