import type { Metadata } from "next";
import Index from "@/app/components/AvInstallationIntegration/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/av-installation-integration") },
  title: "AV Installation & Integration in Dubai | GS IT",
  description:
    // "GS IT mounts and installs displays, audio, cameras and control, makes the interior modifications they need, and integrates everything with your network and meeting platform. Every room is tested before handover.",
    "GS IT provides AV installation and integration in Dubai, including equipment mounting, cabling, system programming, testing and commissioning.",
};

const page = async () => {
    return <Index />;
};

export default page;
