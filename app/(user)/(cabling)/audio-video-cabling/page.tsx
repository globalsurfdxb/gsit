import type { Metadata } from "next";
import AudioVideoCabling from "@/app/components/Cabling/AudioVideoCabling";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/audio-video-cabling") },
};

export default function Page() {
  return <AudioVideoCabling />;
}
