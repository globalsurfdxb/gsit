import type { SophosProductData } from "../Index";
import { ap6_420 } from "./ap6-420";
import { ap6_420e } from "./ap6-420e";
import { ap6_420x } from "./ap6-420x";
import { ap6_840 } from "./ap6-840";
import { ap6_840e } from "./ap6-840e";

// Sophos access point pages under /store/wireless-access-points/sophos, keyed by URL slug
export const sophosApProducts: Record<string, SophosProductData> = Object.fromEntries(
  [ap6_420, ap6_420e, ap6_420x, ap6_840, ap6_840e].map((p) => [p.slug, p]),
);
