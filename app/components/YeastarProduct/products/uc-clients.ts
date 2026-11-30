import type { YeastarProductData } from "../Index";
import { linkusDesktopClient } from "./linkus-desktop-client";
import { linkusForGoogle } from "./linkus-for-google";
import { linkusMobileClient } from "./linkus-mobile-client";
import { linkusWebClient } from "./linkus-web-client";

// Yeastar Linkus client pages (/store/uc-clients/yeastar/<slug>), keyed by URL slug. Add new clients here.
export const yeastarUcClients: Record<string, YeastarProductData> = {
  [linkusDesktopClient.slug]: linkusDesktopClient,
  [linkusForGoogle.slug]: linkusForGoogle,
  [linkusMobileClient.slug]: linkusMobileClient,
  [linkusWebClient.slug]: linkusWebClient,
};
