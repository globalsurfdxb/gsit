import Index from "../../components/CloudSolutions/Index";
import { cloudSolutionsMetadata } from "../../components/CloudSolutions/seo";

export const metadata = cloudSolutionsMetadata;

const page = async () => {
    return <Index />;
};

export default page;
