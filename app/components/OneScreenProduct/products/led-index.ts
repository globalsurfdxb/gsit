import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { withQuoteForm, OS_LED_STORE } from "./shared";
import { ledAllInOne } from "./led-all-in-one";
import { ledDigitalPoster } from "./led-digital-poster";
import { ledFoldable } from "./led-foldable";
import { ledModular } from "./led-modular";

// OneScreen LED video walls under /store/led-video-walls/onescreen, keyed by URL slug
export const onescreenLedProducts: Record<string, LogitechProductData> = {
  [ledAllInOne.slug]: withQuoteForm(ledAllInOne, OS_LED_STORE),
  [ledDigitalPoster.slug]: withQuoteForm(ledDigitalPoster, OS_LED_STORE),
  [ledFoldable.slug]: withQuoteForm(ledFoldable, OS_LED_STORE),
  [ledModular.slug]: withQuoteForm(ledModular, OS_LED_STORE),
};
