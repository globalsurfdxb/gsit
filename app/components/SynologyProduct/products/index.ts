import type { SynologyProductData } from "../Index";
import { ds124 } from "./ds124";
import { ds1525Plus } from "./ds1525-plus";
import { ds1823xsPlus } from "./ds1823xs-plus";
import { ds1825Plus } from "./ds1825-plus";
import { ds223 } from "./ds223";
import { ds223j } from "./ds223j";
import { ds225Plus } from "./ds225-plus";
import { ds2422Plus } from "./ds2422-plus";
import { ds3622xsPlus } from "./ds3622xs-plus";
import { ds423 } from "./ds423";
import { ds425Plus } from "./ds425-plus";
import { ds725Plus } from "./ds725-plus";
import { ds925Plus } from "./ds925-plus";
import { fs200t } from "./fs200t";
import { fs2500 } from "./fs2500";
import { fs3410 } from "./fs3410";
import { fs3420 } from "./fs3420";
import { fs3600 } from "./fs3600";
import { fs6400 } from "./fs6400";
import { fs6420 } from "./fs6420";
import { rs11626xsPlus } from "./rs11626xs-plus";
import { rs1221Plus } from "./rs1221-plus";
import { rs1226Plus } from "./rs1226-plus";
import { rs1626xsPlus } from "./rs1626xs-plus";
import { rs2423Plus } from "./rs2423-plus";
import { rs2825rpPlus } from "./rs2825rp-plus";
import { rs3618xs } from "./rs3618xs";
import { rs3621rpxs } from "./rs3621rpxs";
import { rs3626xs } from "./rs3626xs";
import { rs422Plus } from "./rs422-plus";
import { rs4826xsPlus } from "./rs4826xs-plus";
import { rs6426xsPlus } from "./rs6426xs-plus";
import { rs826Plus } from "./rs826-plus";

// Every Synology NAS product page, keyed by URL slug (/store/nas/synology/<slug>)
export const synologyProducts: Record<string, SynologyProductData> = Object.fromEntries(
  [ds124, ds1525Plus, ds1823xsPlus, ds1825Plus, ds223, ds223j, ds225Plus, ds2422Plus, ds3622xsPlus, ds423, ds425Plus, ds725Plus, ds925Plus, fs200t, fs2500, fs3410, fs3420, fs3600, fs6400, fs6420, rs11626xsPlus, rs1221Plus, rs1226Plus, rs1626xsPlus, rs2423Plus, rs2825rpPlus, rs3618xs, rs3621rpxs, rs3626xs, rs422Plus, rs4826xsPlus, rs6426xsPlus, rs826Plus].map((p) => [p.slug, p]),
);
