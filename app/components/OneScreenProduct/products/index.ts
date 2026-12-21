import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { withQuoteForm, OS_STORE } from "./shared";
import { touchscreenCore } from "./touchscreen-core";
import { touchscreenTl7 } from "./touchscreen-tl7";
import { wandr } from "./wandr";

// OneScreen interactive displays under /store/interactive-displays/onescreen, keyed by URL slug
export const onescreenProducts: Record<string, LogitechProductData> = {
  [touchscreenCore.slug]: withQuoteForm(touchscreenCore, OS_STORE),
  [touchscreenTl7.slug]: withQuoteForm(touchscreenTl7, OS_STORE),
  [wandr.slug]: withQuoteForm(wandr, OS_STORE),
};
