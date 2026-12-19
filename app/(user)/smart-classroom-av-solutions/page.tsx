import type { Metadata } from "next";
import Index from "../../components/SmartClassroomSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/smart-classroom-av-solutions") },
};

const page = async () => {
    return <Index />;
};

export default page;
