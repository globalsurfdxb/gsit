import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftJsonLd, microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/tenant-to-tenant-migration-services";

export const metadata = microsoftMetadata(data);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: microsoftJsonLd(data) }} />
      <MicrosoftPage data={data} />
    </>
  );
}
