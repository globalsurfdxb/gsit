import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // app/global-not-found.tsx: 404 page for unmatched URLs (needed because the app has two root layouts)
  experimental: {
    globalNotFound: true,
  },
  images: {
    dangerouslyAllowSVG: true,
    // CMS uploads are Dropbox shared links rewritten to dl.dropboxusercontent.com (lib/utils/connectDropbox.ts).
    // Any path and query string (?rlkey=...) on that host, same as the deprecated `domains` setting allowed.
    remotePatterns: [{ protocol: "https", hostname: "dl.dropboxusercontent.com", pathname: "/**" }],
  },
  async redirects() {
    return [
      "/yealink-speakerphones",
     "/yealink-wired-headsets",
      "/yealink-dect-wireless-headsets",
      "/yealink-bluetooth-wireless-headsets",
    ].map((source) => ({
      source,
      destination: "/yealink-headsets-and-speakerphones",
      statusCode: 301 as const,
    })).concat(
      // Touch consoles moved from the video conferencing store to /store/yealink-touch-consoles/<slug>
      ["ctp25", "mtouch-plus", "mtouch-plus-ext", "mtouch-plus-mb", "ct200", "ct300"].map((model) => ({
        source: `/store/video-conferencing-devices/yealink/yealink-${model}`,
        destination: `/store/yealink-touch-consoles/yealink-${model}`,
        statusCode: 301 as const,
      })),
      // Wireless presentation devices moved to /store/yealink-wireless-presentation-system/<slug>
      ["roomcast-e2", "pa20", "wpp30", "mb-remote"].map((model) => ({
        source: `/store/video-conferencing-devices/yealink/yealink-${model}`,
        destination: `/store/yealink-wireless-presentation-system/yealink-${model}`,
        statusCode: 301 as const,
      })),
      // Yealink product pages moved under /store (category pages such as /yealink-touch-consoles stay where they are)
      [
        ["/yealink-touch-consoles/:product", "/store/yealink-touch-consoles/:product"],
        ["/yealink-wireless-presentation-system/:product", "/store/yealink-wireless-presentation-system/:product"],
        ["/yealink/:type(headset|ip-phone|speakerphone)/:product", "/store/yealink/:type/:product"],
      ].map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
        [
        ["/store/next-generation-firewall-products/cisco/cisco-firepower-1200", "/store/next-generation-firewall-products/cisco/cisco-secure-firewall-1200"],
        ["/store/wireless-access-points/cisco/cisco-catalyst-9115-series", "/store/wireless-access-points/cisco/cisco-wireless-9174-series"],
        ["/store/wireless-access-points/cisco/cisco-meraki-mr36-series", "/store/wireless-access-points/cisco/cisco-catalyst-9172-series"],
        ["/store/wireless-access-points/cisco/cisco-meraki-mr44-series", "/store/wireless-access-points/cisco/cisco-wireless-9174-series"],
        ["/store/wireless-access-points/cisco/cisco-meraki-mr46-series", "/store/wireless-access-points/cisco/cisco-wireless-9176-series"],
        ["/store/network-routers/cisco/cisco-catalyst-113x-isrs", "/cisco-network-routers"],
        ["/store/network-routers/cisco/cisco-catalyst-116x-isrs", "/cisco-network-routers"],
        ["/store/ip-phones/cisco/cisco-ip-conference-phone-8832", "/cisco-ip-phones"],
        // Old Yeastar pages: series and quote pages go to the partner page, models to /store/ip-pbx/yeastar/<slug>.
        // The discontinued S100 and S300 go to their replacements, the P560 and P570.
        ["/yeastar-p-series-pbx-system", "/yeastar-partner-dubai"],
        ["/yeastar-s-series-pbx-system", "/yeastar-partner-dubai"],
        ["/yeastar-linkus", "/store/uc-clients/yeastar"],
        ["/yeastar/pbx/s-series/s412-voip-pbx", "/store/ip-pbx/yeastar/s412"],
        ["/s412-voip-pbx", "/store/ip-pbx/yeastar/s412"],
        ["/yeastar/pbx/s-series/s50-voip-pbx", "/store/ip-pbx/yeastar/s50"],
        ["/s50-voip-pbx", "/store/ip-pbx/yeastar/s50"],
        ["/yeastar/pbx/s-series/s20", "/store/ip-pbx/yeastar/s20"],
        ["/yeastar/pbx/s20", "/store/ip-pbx/yeastar/s20"],
        ["/yeastar/pbx/s-series/s100-voip-pbx", "/store/ip-pbx/yeastar/p560"],
        ["/s100-voip-pbx", "/store/ip-pbx/yeastar/p560"],
        ["/yeastar/pbx/s-series/s300-voip-pbx", "/store/ip-pbx/yeastar/p570"],
        ["/s300-voip-pbx", "/store/ip-pbx/yeastar/p570"],
        ["/yeastar-meeting-room-scheduler", "/meeting-room-solutions"],
        ["/yeastar/meeting-room-scheduler/ds7510", "/meeting-room-solutions"],
        ["/yeastar/meeting-room-scheduler/ds7310", "/meeting-room-solutions"],
        ["/yeastar/meeting-room-scheduler/ds7315", "/meeting-room-solutions"],
        ["/get-a-quote-yeastar", "/yeastar-partner-dubai"],
        ["/yeastar-product-demo", "/yeastar-partner-dubai"],
        // Old Synology range and series pages go to the partner page
        ["/synology-products", "/synology-partner-dubai"],
        ["/xs-series", "/synology-partner-dubai"],
        ["/plus-series", "/synology-partner-dubai"],
        ["/value-series", "/synology-partner-dubai"],
        ["/j-series", "/synology-partner-dubai"],
        ["/synology-nas", "/synology-partner-dubai"],
        ["/synology-solutions", "/synology-partner-dubai"],
        // Old Veeam page replaced by the Veeam partner page (security partner pages handoff, approved 4 Dec 2026)
        ["/veeam-data-backup", "/veeam-partner-dubai"],
        // Older IdeaHub models go to their current replacements
        ["/store/interactive-display/huawei/ideahub-es2-plus", "/store/interactive-display/huawei/ideahub-es3"],
        ["/store/interactive-display/huawei/ideahub-es2", "/store/interactive-display/huawei/ideahub-es3"],
        ["/store/interactive-display/huawei/ideahub-s2", "/store/interactive-display/huawei/ideahub-s3"],
        ["/store/interactive-display/huawei/ideahub-b2", "/store/interactive-display/huawei/ideahub-b3"],
        ["/store/interactive-display/huawei/ideahub-board-2", "/store/interactive-display/huawei/ideahub-board-3-pro"],
        // Microsoft pages (a131 handoff, redirects.md section A): retired Gold partner page, duplicate pricing pages,
        // Priva (covered on Purview), the thin Azure disaster recovery series and pages covered by /microsoft-365
        ["/certified-microsoft-gold-partner", "/microsoft-partner-dubai"],
        ["/microsoft-office-365", "/microsoft-365-pricing-plans"],
        ["/microsoft-365-business-premium-plans", "/microsoft-365-pricing-plans"],
        ["/microsoft-priva", "/microsoft-purview"],
        ["/azure-disaster-recovery", "/azure-cloud-solutions"],
        ["/azure-solution-overview", "/azure-cloud-solutions"],
        ["/azure-how-it-works", "/azure-cloud-solutions"],
        ["/azure-typical-scope-of-work", "/azure-cloud-solutions"],
        ["/azure-investment-layout", "/azure-cloud-solutions"],
        ["/microsoft-365-apps-and-services", "/microsoft-365"],
        ["/microsoft-modern-workplace-solutions", "/microsoft-365"],
        ["/microsoft-edge-for-business", "/microsoft-365"],

        // Old IT AMC handover page: same content now lives at the switching provider page
        ["/structured-handover-it-amc", "/switching-it-amc-provider-dubai"],

        ["/acronis-data-backup", "/acronis-advanced-backup"],
        ["/cyber-security", "/cyber-security-solutions-dubai"],
        ["/av-solutions", "/audio-video-solutions"],

        // Page slug renames (slug update sheet, Dec 2026): old slug → new slug
        ["/av-consulting-design", "/av-design-and-consulting"],
        ["/av-installation-integration", "/av-installation-and-integration"],
        ["/boardroom-av", "/boardroom-av-solutions"],
        ["/cable-rearrangement", "/cable-rearrangement-issue-fixing-and-maintenance"],
        ["/campus-wi-fi-solutions", "/campus-wifi-solutions"],
        ["/cloud-solutions", "/cloud-and-ai-solutions"],
        ["/digital-kiosk-solutions", "/digital-kiosks"],
        ["/fiber-optic-splicing", "/optic-fiber-splicing"],
        ["/home-cinema-solutions", "/home-cinema-solution"],
        ["/immersive-room-solutions", "/immersive-room-av-solutions"],
        ["/interactive-display", "/interactive-display-solutions"],
        ["/ip-phone", "/ip-telephone-solutions-dubai"],
        ["/iptv-for-cruiseship", "/marine-iptv"],
        ["/iptv-for-hospitality", "/hospitality-iptv"],
        ["/iptv-solutions", "/iptv-dubai"],
        ["/it-services", "/it-services-dubai"],
        ["/meeting-room", "/meeting-room-solutions"],
        ["/nas-storage", "/nas-solutions"],
        ["/network-infrastructure", "/network-solutions"],
        ["/new-office-it-setup", "/new-office-it-setup-dubai"],
        ["/podcast-room-solutions", "/podcast-room-av-solutions"],
        ["/remote-it-support-amc", "/remote-it-support-dubai"],
        ["/resident-It-engineer-amc", "/resident-it-engineer-amc"],
        ["/smart-classroom-solutions", "/smart-classroom-av-solutions"],
        ["/telephone-cabling", "/telephonic-cabling"],
        ["/townhall-solutions", "/townhall-av-solutions"],
        ["/video-conferencing", "/video-conferencing-solutions"],
        ["/videowall-solutions", "/video-wall-solutions"],
        ["/wi-fi-solutions", "/wifi-solutions"],
        ["/blog", "/blogs"],
        ["/on-call-it-support-dubai", "/oncall-it-support-dubai"],
        ["/iot-solutions-dubai", "/iot-services"],
        ["/structured-cabling", "/structured-cabling-company"],
        // Old pages kept as noindex copies under /backup/; their old slugs go to the newer live pages
        // ["/switching-routing", "/switching-and-routing-solutions"],
        ["/managed-wi-fi-solutions", "/managed-wifi-solutions-dubai"],
        ["/integrated-call-center-solutions", "/call-center-solutions"],

      ].map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
    );
  },
};

export default nextConfig;
