import type { SophosProductData } from "../Index";
import { sophosNdr } from "./sophos-ndr";
import { sophosXgs_88 } from "./sophos-xgs-88";
import { sophosXgs_88w } from "./sophos-xgs-88w";
import { sophosXgs_108 } from "./sophos-xgs-108";
import { sophosXgs_108w } from "./sophos-xgs-108w";
import { sophosXgs_118 } from "./sophos-xgs-118";
import { sophosXgs_118w } from "./sophos-xgs-118w";
import { sophosXgs_128 } from "./sophos-xgs-128";
import { sophosXgs_128w } from "./sophos-xgs-128w";
import { sophosXgs_138 } from "./sophos-xgs-138";
import { sophosXgs_2100 } from "./sophos-xgs-2100";
import { sophosXgs_2300 } from "./sophos-xgs-2300";
import { sophosXgs_2380 } from "./sophos-xgs-2380";
import { sophosXgs_3100 } from "./sophos-xgs-3100";
import { sophosXgs_3300 } from "./sophos-xgs-3300";
import { sophosXgs_3380 } from "./sophos-xgs-3380";
import { sophosXgs_4300 } from "./sophos-xgs-4300";
import { sophosXgs_4500 } from "./sophos-xgs-4500";
import { sophosXgs_4580 } from "./sophos-xgs-4580";
import { sophosXgs_5500 } from "./sophos-xgs-5500";
import { sophosXgs_5580 } from "./sophos-xgs-5580";
import { sophosXgs_6500 } from "./sophos-xgs-6500";
import { sophosXgs_7500 } from "./sophos-xgs-7500";
import { sophosXgs_8500 } from "./sophos-xgs-8500";

// Sophos firewall and NDR pages under /store/next-generation-firewall-products/sophos, keyed by URL slug
export const sophosFirewallProducts: Record<string, SophosProductData> = Object.fromEntries(
  [sophosNdr, sophosXgs_88, sophosXgs_88w, sophosXgs_108, sophosXgs_108w, sophosXgs_118, sophosXgs_118w, sophosXgs_128, sophosXgs_128w, sophosXgs_138, sophosXgs_2100, sophosXgs_2300, sophosXgs_2380, sophosXgs_3100, sophosXgs_3300, sophosXgs_3380, sophosXgs_4300, sophosXgs_4500, sophosXgs_4580, sophosXgs_5500, sophosXgs_5580, sophosXgs_6500, sophosXgs_7500, sophosXgs_8500].map((p) => [p.slug, p]),
);
