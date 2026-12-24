import Index from "../../components/DigitalSignageSolutions/Index";
import {
  digitalSignageSolutionsMetadata,
  digitalSignageSolutionsJsonLd,
} from "../../components/DigitalSignageSolutions/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = digitalSignageSolutionsMetadata;

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: digitalSignageSolutionsJsonLd() }}
    />
    <Index />
  </>
);

export default page;
