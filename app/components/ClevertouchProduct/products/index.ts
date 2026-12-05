import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { core } from "./core";
import { edge } from "./edge";
import { impactLux } from "./impact-lux";
import { impactLux2 } from "./impact-lux-2";
import { luxForEnterprise2 } from "./lux-for-enterprise-2";
import { proSeries3 } from "./pro-series-3";
import { secure } from "./secure";

// Clevertouch interactive displays under /store/interactive-displays/clevertouch, keyed by URL slug
export const clevertouchProducts: Record<string, LogitechProductData> = {
  [core.slug]: core,
  [proSeries3.slug]: proSeries3,
  [edge.slug]: edge,
  [secure.slug]: secure,
  [luxForEnterprise2.slug]: luxForEnterprise2,
  [impactLux2.slug]: impactLux2,
  [impactLux.slug]: impactLux,
};
