import Index from "@/app/components/ProfessionalAudioPaSystems/Index";
import {
  professionalAudioPaSystemsMetadata,
  professionalAudioPaSystemsJsonLd,
} from "@/app/components/ProfessionalAudioPaSystems/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = professionalAudioPaSystemsMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: professionalAudioPaSystemsJsonLd() }} />
    <Index />
  </>
);

export default page;
