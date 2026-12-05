import type { NeatProductData } from "../types";
import { neatBarGen2 } from "./bar-gen-2";
import { neatBarPro } from "./bar-pro";
import { neatBoard32 } from "./board-32";
import { neatBoard50 } from "./board-50";
import { neatBoardPro } from "./board-pro";
import { neatPadGen2 } from "./pad-gen-2";
import { neatPadPro } from "./pad-pro";
import { neatCenter } from "./center";

// Neat products under /store/video-conferencing-devices/neat, keyed by URL slug
export const neatProducts: Record<string, NeatProductData> = {
  [neatBarGen2.slug]: neatBarGen2,
  [neatBarPro.slug]: neatBarPro,
  [neatBoard32.slug]: neatBoard32,
  [neatBoard50.slug]: neatBoard50,
  [neatBoardPro.slug]: neatBoardPro,
  [neatPadGen2.slug]: neatPadGen2,
  [neatPadPro.slug]: neatPadPro,
  [neatCenter.slug]: neatCenter,
};
