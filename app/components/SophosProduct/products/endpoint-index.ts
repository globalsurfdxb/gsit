import type { SophosProductData } from "../Index";
import { edr } from "./edr";
import { endpoint } from "./endpoint";
import { mdr } from "./mdr";
import { mobile } from "./mobile";
import { workloadProtection } from "./workload-protection";
import { workspaceProtection } from "./workspace-protection";
import { xdr } from "./xdr";

// Sophos endpoint security pages under /store/endpoint-security/sophos, keyed by URL slug
export const sophosEndpointProducts: Record<string, SophosProductData> = Object.fromEntries(
  [endpoint, edr, xdr, mdr, workloadProtection, mobile, workspaceProtection].map((p) => [p.slug, p]),
);
