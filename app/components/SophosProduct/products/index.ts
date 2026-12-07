import type { SophosProductData } from "../Index";
import { email } from "./email";
import { emailPlus } from "./email-plus";

// Sophos email security pages under /store/email-security/sophos, keyed by URL slug
export const sophosEmailProducts: Record<string, SophosProductData> = {
  [email.slug]: email,
  [emailPlus.slug]: emailPlus,
};
