import type { SophosProductData } from "../Index";
import { cs101_8 } from "./cs101-8";
import { cs101_8fp } from "./cs101-8fp";
import { cs210_8fp } from "./cs210-8fp";
import { cs1010_8fp } from "./cs1010-8fp";
import { cs110_24 } from "./cs110-24";
import { cs110_24fp } from "./cs110-24fp";
import { cs210_24fp } from "./cs210-24fp";
import { cs110_48 } from "./cs110-48";
import { cs110_48p } from "./cs110-48p";
import { cs110_48fp } from "./cs110-48fp";
import { cs210_48fp } from "./cs210-48fp";

// Sophos switch pages under /store/network-switches/sophos, keyed by URL slug
export const sophosSwitchProducts: Record<string, SophosProductData> = Object.fromEntries(
  [cs101_8, cs101_8fp, cs210_8fp, cs1010_8fp, cs110_24, cs110_24fp, cs210_24fp, cs110_48, cs110_48p, cs110_48fp, cs210_48fp].map((p) => [p.slug, p]),
);
