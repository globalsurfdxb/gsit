import type { YeastarProductData } from "../Index";
import { taFxoGateways } from "./ta-fxo-gateways";
import { taFxsGateways } from "./ta-fxs-gateways";
import { tbBriGateways } from "./tb-bri-gateways";
import { teE1T1PriGateways } from "./te-e1-t1-pri-gateways";
import { tg4gGateways } from "./tg-4g-gateways";

// Yeastar VoIP gateway pages (/store/voip-gateways/yeastar/<slug>), keyed by URL slug. Add new gateways here.
export const yeastarGateways: Record<string, YeastarProductData> = {
  [taFxoGateways.slug]: taFxoGateways,
  [taFxsGateways.slug]: taFxsGateways,
  [tbBriGateways.slug]: tbBriGateways,
  [teE1T1PriGateways.slug]: teE1T1PriGateways,
  [tg4gGateways.slug]: tg4gGateways,
};
