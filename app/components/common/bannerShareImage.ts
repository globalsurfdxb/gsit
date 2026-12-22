import path from "node:path";
import sharp from "sharp";
import { SITE } from "@/app/components/common/site";

// og:image / twitter:image (and the schema image) built from a page's banner data, so it follows the banner by itself:
// - the mobile banner (mobbanner), or the desktop banner (backgroundImage) when there is no mobile one.
//   The desktop banner keeps empty space on the left for the title, so the mobile crop makes the better preview.
// - real pixel width, height and type, read from the file at build time
// - the banner's alt text (one alt for every screen size)
// Change the banner image in the page data and the share image, its size and type update with it.

type BannerImages = {
  mobbanner?: string;
  backgroundImage?: string;
  backgroundImageAlt?: string;
};

export async function bannerShareImage(banner: BannerImages) {
  const src = banner.mobbanner || banner.backgroundImage;
  if (!src) return undefined;
  const { width, height, format } = await sharp(path.join(/* turbopackIgnore: true */ process.cwd(), "public", src)).metadata();
  return {
    url: `${SITE}${src}`,
    type: `image/${format}`,
    width: width as number,
    height: height as number,
    alt: banner.backgroundImageAlt ?? "",
  };
}
