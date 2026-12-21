import path from "node:path";
import sharp from "sharp";
import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { SITE } from "@/app/components/common/site";

// og:image / twitter:image for a OneScreen product: its main image with real pixel size, type and the hero alt text
export async function shareImage(data: LogitechProductData) {
  if (!data.image) return undefined;
  const { width, height, format } = await sharp(path.join(/* turbopackIgnore: true */ process.cwd(), "public", data.image)).metadata();
  const alt = data.heroData.gallery.find((g) => g.src === data.image)?.alt ?? data.name;
  return [{ url: `${SITE}${data.image}`, width, height, type: `image/${format === "jpeg" ? "jpeg" : format}`, alt }];
}
