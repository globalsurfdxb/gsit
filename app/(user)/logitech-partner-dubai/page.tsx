import type { Metadata } from "next";
import Index from "../../components/LogitechMeetingRoomDevices/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/logitech-partner-dubai") },
    title: "Logitech Partner Dubai | Logitech Meeting Room Devices | GS IT",
    description:
        "GS IT is a Logitech Partner in Dubai. We supply, install and configure Logitech meeting room devices for businesses across the UAE.",
};

const page = async () => {
    return <Index />;
};

export default page;
