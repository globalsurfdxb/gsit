import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { oceanprotectXSeries } from "./oceanprotect-x-series";
import { oceanstorA600 } from "./oceanstor-a600";
import { oceanstorA800 } from "./oceanstor-a800";
import { oceanstorDorado2100 } from "./oceanstor-dorado-2100";
import { oceanstorDorado3000 } from "./oceanstor-dorado-3000";
import { oceanstorDorado50006000 } from "./oceanstor-dorado-5000-6000";
import { oceanstorDorado800018000 } from "./oceanstor-dorado-8000-18000";
import { oceanstorHybridFlash } from "./oceanstor-hybrid-flash";
import { oceanstorPacific9540 } from "./oceanstor-pacific-9540";
import { oceanstorPacific9926 } from "./oceanstor-pacific-9926";
import { oceanstorPacific9928 } from "./oceanstor-pacific-9928";
import { ideahubS3 } from "./ideahub-s3";
import { ideahubEs3 } from "./ideahub-es3";
import { ideahubB3 } from "./ideahub-b3";
import { ideahubBoard3Pro } from "./ideahub-board-3-pro";
import { ideahubK3 } from "./ideahub-k3";
import { ekitengineAp371 } from "./ekitengine-ap371";
import { ekitengineAp572 } from "./ekitengine-ap572";
import { ekitengineAp673 } from "./ekitengine-ap673";
import { ekitengineAp771 } from "./ekitengine-ap771";
import { ekitengineAp772 } from "./ekitengine-ap772";
import { ekitengineS310 } from "./ekitengine-s310";
import { ekitengineS310s } from "./ekitengine-s310s";
import { ekitengineS620 } from "./ekitengine-s620";
import { ekitengineAr180 } from "./ekitengine-ar180";
import { ekitengineAr280 } from "./ekitengine-ar280";
import { ekitengineUsg6000fS } from "./ekitengine-usg6000f-s";
import { airengine577321 } from "./airengine-5773-21";
import { airengine577321hw } from "./airengine-5773-21hw";
import { airengine577626 } from "./airengine-5776-26";
import { airengine5776iOutdoor } from "./airengine-5776i-outdoor";
import { airengine677657t } from "./airengine-6776-57t";
import { airengine8771X1t } from "./airengine-8771-x1t";
import { airengineAccessControllers } from "./airengine-access-controllers";
import { cloudengine8800 } from "./cloudengine-8800";
import { cloudengineS12700e } from "./cloudengine-s12700e";
import { cloudengineS12700h } from "./cloudengine-s12700h";
import { cloudengineS16700 } from "./cloudengine-s16700";
import { cloudengineS3710H } from "./cloudengine-s3710-h";
import { cloudengineS5732HV2 } from "./cloudengine-s5732-h-v2";
import { cloudengineS5735LV2 } from "./cloudengine-s5735-l-v2";
import { cloudengineS5735SV2 } from "./cloudengine-s5735-s-v2";
import { cloudengineS5735iHV2 } from "./cloudengine-s5735i-h-v2";
import { cloudengineS5755H } from "./cloudengine-s5755-h";
import { cloudengineS6730HV2 } from "./cloudengine-s6730-h-v2";
import { cloudengineS6750H } from "./cloudengine-s6750-h";
import { cloudengineS6780H } from "./cloudengine-s6780-h";
import { netengineAr610 } from "./netengine-ar610";
import { netengineAr650 } from "./netengine-ar650";
import { netengineAr5710S } from "./netengine-ar5710-s";
import { netengineAr5710H } from "./netengine-ar5710-h";
import { netengineAr6100 } from "./netengine-ar6100";
import { netengineAr6700 } from "./netengine-ar6700";
import { netengineAr8000 } from "./netengine-ar8000";
import { hisecengineUsg6500f } from "./hisecengine-usg6500f";
import { hisecengineUsg6500g } from "./hisecengine-usg6500g";
import { hisecengineUsg6600f } from "./hisecengine-usg6600f";
import { hisecengineUsg6700f } from "./hisecengine-usg6700f";
import { hisecengineUsg6800g } from "./hisecengine-usg6800g";
import { EK_SECTIONS, type EkSection } from "./ekit-shared";

const bySlug = (list: LogitechProductData[]): Record<string, LogitechProductData> =>
  Object.fromEntries(list.map((p) => [p.slug, p]));

// Huawei data storage pages (/store/storage/huawei/<slug>), keyed by URL slug. Add new storage products here.
// The data files are generated from the huawei-data-storage-solutions/<slug>/index.html design pages.
export const huaweiStorageProducts = bySlug([
  oceanprotectXSeries,
  oceanstorA600,
  oceanstorA800,
  oceanstorDorado2100,
  oceanstorDorado3000,
  oceanstorDorado50006000,
  oceanstorDorado800018000,
  oceanstorHybridFlash,
  oceanstorPacific9540,
  oceanstorPacific9926,
  oceanstorPacific9928,
]);

// Huawei IdeaHub pages (/store/interactive-display/huawei/<slug>), keyed by URL slug.
// The data files are generated from the huawei-ideahub-interactive-display-products/<slug>/index.html design pages.
export const huaweiIdeahubProducts = bySlug([ideahubS3, ideahubEs3, ideahubB3, ideahubBoard3Pro, ideahubK3]);

// Huawei eKit pages, keyed by URL slug. Each lives in one of four store sections (see EK_SECTIONS in ekit-shared.ts).
// The data files are generated from the huawei-ekit/<slug>/index.html design pages.
export const huaweiEkitProducts = bySlug([
  ekitengineAp371,
  ekitengineAp572,
  ekitengineAp673,
  ekitengineAp771,
  ekitengineAp772,
  ekitengineS310,
  ekitengineS310s,
  ekitengineS620,
  ekitengineAr180,
  ekitengineAr280,
  ekitengineUsg6000fS,
]);

// Huawei AirEngine WLAN pages (/store/wireless-access-points/huawei/<slug>), keyed by URL slug.
// The data files are generated from the huawei-wlan-solutions/<slug>/index.html design pages.
export const huaweiWlanProducts = bySlug([
  airengine577321,
  airengine577321hw,
  airengine577626,
  airengine5776iOutdoor,
  airengine677657t,
  airengine8771X1t,
  airengineAccessControllers,
]);

// Huawei CloudEngine switch pages (/store/network-switches/huawei/<slug>), keyed by URL slug.
// The data files are generated from the huawei-network-switches/<slug>/index.html design pages.
export const huaweiSwitchProducts = bySlug([
  cloudengine8800,
  cloudengineS12700e,
  cloudengineS12700h,
  cloudengineS16700,
  cloudengineS3710H,
  cloudengineS5732HV2,
  cloudengineS5735LV2,
  cloudengineS5735SV2,
  cloudengineS5735iHV2,
  cloudengineS5755H,
  cloudengineS6730HV2,
  cloudengineS6750H,
  cloudengineS6780H,
]);

// Huawei NetEngine router pages (/store/network-routers/huawei/<slug>), keyed by URL slug.
// The data files are generated from the huawei-network-routers/<slug>/index.html design pages.
export const huaweiRouterProducts = bySlug([
  netengineAr610,
  netengineAr650,
  netengineAr5710S,
  netengineAr5710H,
  netengineAr6100,
  netengineAr6700,
  netengineAr8000,
]);

// Huawei HiSecEngine firewall pages (/store/next-generation-firewall-products/huawei/<slug>), keyed by URL slug.
// The data files are generated from the huawei-network-security-products/<slug>/index.html design pages.
export const huaweiFirewallProducts = bySlug([
  hisecengineUsg6500f,
  hisecengineUsg6500g,
  hisecengineUsg6600f,
  hisecengineUsg6700f,
  hisecengineUsg6800g,
]);

// Store section of every Huawei networking product: eKit spans four sections, the other ranges sit in one each
const inSection = (products: Record<string, LogitechProductData>, section: EkSection) =>
  Object.fromEntries(Object.keys(products).map((slug) => [slug, section]));
const SECTIONS: Record<string, EkSection> = {
  ...EK_SECTIONS,
  ...inSection(huaweiWlanProducts, "wireless-access-points"),
  ...inSection(huaweiSwitchProducts, "network-switches"),
  ...inSection(huaweiRouterProducts, "network-routers"),
  ...inSection(huaweiFirewallProducts, "next-generation-firewall-products"),
};
const networkProducts = { ...huaweiEkitProducts, ...huaweiWlanProducts, ...huaweiSwitchProducts, ...huaweiRouterProducts, ...huaweiFirewallProducts };

// Huawei products served by one store section's route, e.g. /store/network-switches/huawei/[product]
export const huaweiSectionProducts = (section: EkSection) =>
  Object.fromEntries(Object.entries(networkProducts).filter(([slug]) => SECTIONS[slug] === section));
