 
import type { Metadata } from "next";
import Index from "../../components/CiscoFirewallProducts/Index";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/cisco-firewall-products") },
    title: "Cisco Firewall Solutions in Dubai | GS IT",
    description:
        "Cisco Secure Firewall appliances in Dubai with intrusion prevention, application control and VPN in one device. Sized, installed and supported by GS IT.",
     
};

const page = async () => {
    return <Index />;
};

export default page;
