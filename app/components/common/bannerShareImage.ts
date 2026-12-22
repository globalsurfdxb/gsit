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

// Local preview: under `next dev` the share image points to the dev server itself (http://localhost:3000/...),
// so an Open Graph preview extension shows the image from your local files before it is deployed.
// Production builds never run this and keep the SITE address.
async function shareImageOrigin() {
  if (process.env.NODE_ENV !== "development") return SITE;
  const { headers } = await import("next/headers");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!host) return SITE;
  return `${h.get("x-forwarded-proto") ?? "http"}://${host}`;
}

export async function bannerShareImage(banner: BannerImages) {
  const src = banner.mobbanner || banner.backgroundImage;
  if (!src) return undefined;
  const { width, height, format } = await sharp(path.join(/* turbopackIgnore: true */ process.cwd(), "public", src)).metadata();
  return {
    url: `${await shareImageOrigin()}${src}`,
    type: `image/${format}`,
    width: width as number,
    height: height as number,
    alt: banner.backgroundImageAlt ?? "",
  };
}
