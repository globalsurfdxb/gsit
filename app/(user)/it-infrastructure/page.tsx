import Index from "../../components/ItInfrastructure/Index";
import { itInfrastructureMetadata } from "../../components/ItInfrastructure/seo";

export const metadata = itInfrastructureMetadata;

const page = async () => {
    return <Index />;
};

export default page;
