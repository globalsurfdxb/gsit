"use client";

import { /* Fragment, */ useRef, type ReactNode } from "react";
// import Link from "next/link"; // only used by the hidden breadcrumb
import CustomButton from "@/app/components/common/CustomButton";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import { parseMaxW } from "@/lib/utils/cmsMaxWidth";
import Image from "next/image";
import { Linked } from "@/app/components/common/TextLinks";

export interface ButtonItem {
  text: string;
  icon: string;
  hoverScroll?: boolean;
  bgButton: string;
  dark: boolean;
  href: string;
  hoverBg?: string; // hover fill in place of the default, e.g. "bg-white/10" for an outline button on a dark photo
  leadingIcon?: string; // lucide icon name shown before the text, e.g. "Phone" on a call button
  shortText?: string; // optional shorter label, shown only when the full text would wrap (stacked mobile buttons)
  mobileText?: string; // optional label for phones only (below md), see CustomButton
  hideUrl?: boolean; // same-page target ("#…"): a button instead of a link, so no address shows on hover (see CustomButton)
}
export interface PointsItem {
  value?: string;
  desc?: string;
}
export interface CrumbItem {
  label: string;
  href?: string; // omit for the current page
}
export interface BadgeItem {
  label?: string; // e.g. "Authorized Barco partner"; omit for a standalone badge image
  logo?: string; // badge image; or use mark for a text wordmark
  alt: string;
  mark?: { text: string; accent: string }; // text wordmark instead of an image, e.g. MAX + HUB (accent in brand blue)
  wide?: boolean; // landscape badge image (e.g. Fortinet Authorized Partner): sized by width, wider box
}
export interface FeatureItem {
  crumbs?: CrumbItem[];
  badge?: BadgeItem;
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  descriptionLinks?: { text: string; href: string }[]; // phrases in the description that link to another page
  bannercta?: string;
  subheading?: string; // blue line directly under the heading, e.g. "Tested link by link. Documented port by port."
  bullets?: string[]; // short dot-bullet points in a row under the buttons (in place of the stats)
  backgroundImage: string;
  backgroundImageAlt?: string;
  mobbanner: string;
  mobbannerAlt?: string;
  tabletImage?: string; // optional photo for tablets (768–1279px): sits at the right behind a white fade, so the copy stays readable

  keypoints?: string[]; // shown as a checklist under the description
  buttons: ButtonItem[];
  points?: PointsItem[];
}

interface BannerProps {
  bannerData: FeatureItem;
  padding?: string;
  descstyle?: string;
  classpointdes?: string;
  subtitleClassName?: string;
  // Width of the hero text column, chosen per breakpoint. Each is a key
  // ("65" | "60" | "57" | "50") mapped to a CSS width via the .hero-cw-* rules
  // in globals.css (57 → 57.47%). lg applies from 1024px up; 3xl overrides it
  // from 1715px up. Defaults: lg 65, 3xl 57.
  contentWidthLg?: string;
  contentWidth3xl?: string;
  contentMaxWidth?: number;
  darkMode?: boolean;
  // Opt-in, with darkMode: dark only from 768px up (tablet and desktop, the photo-behind-text layout).
  // Phones keep the light hero: white fade under the photo, white content box, normal text colours. Off by default.
  darkModeDesktopOnly?: boolean;
  // With darkMode: heading highlight and point values in the primary colour from 768px up (phones keep the light blue on navy)
  darkAccentPrimary?: boolean;
  // With darkMode: a hex colour (e.g. "#22242c") for the fades and the phone background, in place of the default navy.
  // For photos that are already dark (AV control & room automation page).
  darkTone?: string;
  // Full-width overlay on every desktop size (md and up, including 3xl),
  // replacing the default overlay that is hidden from 3xl.
  desktopOverlay?: boolean;
  // Opt-in: hide every overlay over the photo (white or tone fade, tablet fade, black layer) from this screen width up,
  // in px, e.g. 1280 (xl) or 1340. Smaller screens keep it. Off by default.
  hideOverlayFrom?: number;
  // Opt-in: image quality of the banner photos (mobile and desktop <Image>), e.g. 90. Must be listed in
  // images.qualities in next.config.ts. Off by default: 75, as before.
  imageQuality?: number;
  // Opt-in, with desktopOverlay (white): a soft fade in place of the default one, set per screen width in % of the banner.
  // solid: white up to here; end: fully clear from here; between them the white thins out smoothly.
  // from: screen width in px it applies from (leave out on the first entry), e.g.
  // [{ solid: 35, end: 90 }, { from: 1024, solid: 30, end: 80 }]
  overlayFade?: OverlayFadeStep[];
  // Opt-in, without desktopOverlay: keep the side fade behind the copy on wide screens (1715px+), where it is otherwise hidden
  sideFadeWide?: boolean;
  // Opt-in, without desktopOverlay (white): look of the side fade behind the copy.
  // "default": the current fade; "medium": between the two; "light": lighter, spread over the whole width so more of the photo shows
  sideFadeVariant?: SideFadeVariant;
  // Opt-in, without desktopOverlay: white side fade only from 768px to 1299px, none from 1300px up,
  // for photos with their own fade baked in (default off)
  hideSideFade1300?: boolean;
  // Tablet and desktop: a semi-transparent black layer over the image, under the text.
  blackOverlay?: boolean;
  // Custom fade over the image on tablet and desktop (all sizes, incl. 3xl), in place of the default one (Yeastar page).
  customFade?: string;
  tabletOverlay?: boolean; // opt-in: extra white fade from the left on tablets only (768–1279px), so the copy stays readable over the photo
  // Optional content ordering and marker styles used by service-page heroes.
  // Defaults preserve the existing banner layout on all current pages.
  bannerCtaBeforeDescription?: boolean;
  bannerCtaClassName?: string;
  keypointsAfterButtons?: boolean;
  keypointsStyle?: "check" | "bullet";
  keypointsColumns?: 1 | 2 | 4; // 1: a short stacked list, e.g. three ticks under a service hero
  keypointTextClassName?: string;
  descriptionClassName?: string;
  // Show backgroundImage whole, in a framed box (right side on desktop, top on
  // mobile) instead of as a full-bleed photo. For product cut-out shots.
  productShot?: boolean;
  // With productShot: the image fills a rounded, shadowed frame at its own shape (screenshots, photos,
  // illustrations) instead of sitting small on a grey panel. Uses backgroundImageAlt as its alt text.
  framed?: boolean;
  // Phones: the mobile photo takes bannerData.mobbannerAlt as its alt (falls back to backgroundImageAlt).
  // Left off: the mobile photo uses backgroundImageAlt, as before.
  useMobbannerAlt?: boolean;
  contentClass?: string;
  // Inline illustration (e.g. an animated SVG) in place of the photos: on top on phones, in the right half from 768px.
  // The element fills its box; give it its own background. backgroundImage / mobbanner are not shown when it is set.
  art?: ReactNode;
  // Phones, opt-in: crop the mobile photo to this width/height (e.g. "4/3") so it takes less height;
  // mobileImagePosition picks the part kept (CSS object-position, e.g. "center 25%"). Left off: the photo at its own shape.
  mobileImageRatio?: string;
  mobileImagePosition?: string;
  // Phones, opt-in: a fixed height in px for the mobile photo (e.g. 340), cropped to fill the width; mobileImagePosition
  // picks the part kept. Left off: the photo at its own shape (at least 340px tall), or mobileImageRatio when set.
  mobileImageHeight?: number;
}
// Partner badge: label above a logo on a white card
function HeroBadge({
  badge,
  className,
}: {
  badge: BadgeItem;
  className: string;
}) {
  // Label above a text wordmark (no logo image)
  if (badge.mark) {
    return (
      <div
        role="img"
        aria-label={badge.alt}
        className={`flex flex-col items-center gap-1.5 rounded-xl bg-white px-5 py-3.5 shadow-[0_4px_18px_rgb(2_2_58_/_0.06)] ${className}`}
      >
        {badge.label && (
          <small className="text-[10px] uppercase tracking-[0.06em] text-paragraph">
            {badge.label}
          </small>
        )}
        <span className="text-[18px] font-bold leading-[1.2] tracking-[0.12em] text-[#111]">
          {badge.mark.text}
          <span className="text-primary">{badge.mark.accent}</span>
        </span>
      </div>
    );
  }
  // No label: the logo is itself a badge (e.g. Yealink Gold), shown on its own
  if (!badge.label && badge.wide) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={badge.logo}
        alt={badge.alt}
        width={560}
        height={162}
        className={`h-auto !w-[150px] self-start drop-shadow-[0_12px_20px_rgb(17_74_159_/_0.22)] min-[768px]:!w-[240px] ${className}`}
      />
    );
  }
  if (!badge.label) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={badge.logo}
        alt={badge.alt}
        width={150}
        height={186}
        className={`h-auto !w-[104px] drop-shadow-[0_12px_20px_rgb(17_74_159_/_0.22)] min-[768px]:w-[150px] ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex flex-col items-start gap-2 rounded-2xl border border-[#e3e8f0] bg-white px-4 py-3 shadow-[0_16px_24px_0_#114a9f24] min-[900px]:gap-2.5 min-[900px]:px-5 min-[900px]:py-4 ${className}`}
    >
      <span className="text-[12px] uppercase tracking-[0.06em] text-paragraph">
        {badge.label}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge.logo}
        alt={badge.alt}
        width={143}
        height={44}
        className="h-8 w-auto max-w-none object-contain min-[900px]:h-10"
      />
    </div>
  );
}

export type SideFadeVariant = "default" | "medium" | "light";

// White side fade (image on the right -> copy on the left), one per variant
const SIDE_FADES: Record<SideFadeVariant, string> = {
  default: "linear-gradient(270.05deg, #e3e2e400 .04%, #ffffffad 28.62%, #fff 55.84% 93.96%)",
  medium: "linear-gradient(270.05deg, #ffffff00 0%, #ffffff73 25%, #ffffffcc 50%, #fffffff2 75%, #fff 90%)",
  light: "linear-gradient(270.05deg, #ffffff00 0%, #ffffff33 25%, #ffffff99 55%, #ffffffe6 85%, #fff 100%)",
};

export type OverlayFadeStep = { from?: number; solid: number; end: number };

// The soft fade: white to --fade-solid, then thinning out on an ease curve until --fade-end (both set per width in CSS)
const SOFT_FADE_STEPS = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1];
const SOFT_FADE = `linear-gradient(90deg, #fff 0%, ${SOFT_FADE_STEPS.map((t) => {
  const alpha = +(1 - t * t * (3 - 2 * t)).toFixed(3);
  return `rgb(255 255 255 / ${alpha}) calc(var(--fade-solid) + (var(--fade-end) - var(--fade-solid)) * ${t})`;
}).join(", ")})`;

// One class per fade setting, and its CSS: the stops for each screen width, smallest first
const overlayFadeCss = (steps: OverlayFadeStep[]) => {
  const clean = steps
    .map((s) => {
      const solid = Math.min(100, Math.max(0, s.solid));
      return { from: s.from && s.from > 0 ? Math.round(s.from) : 0, solid, end: Math.min(100, Math.max(solid, s.end)) };
    })
    .sort((a, b) => a.from - b.from);
  const key = clean.map((s) => `${s.from}-${s.solid}-${s.end}`).join("_").replace(/\./g, "p");
  const cls = `banner-fade-${key}`;
  const css = clean
    .map((s) => {
      const rule = `.${cls} { --fade-solid: ${s.solid}%; --fade-end: ${s.end}%; }`;
      return s.from ? `@media (min-width: ${s.from}px) { ${rule} }` : rule;
    })
    .join(" ");
  return { cls, css };
};

export default function BannerMain({
  bannerData,
  padding,
  descstyle,
  classpointdes,
  contentWidthLg = "65",
  contentWidth3xl = "57",
  contentMaxWidth,
  darkMode = false,
  darkModeDesktopOnly = false,
  darkAccentPrimary = false,
  darkTone,
  desktopOverlay = false,
  hideOverlayFrom,
  imageQuality = 75,
  overlayFade,
  sideFadeWide = false,
  sideFadeVariant = "default",
  hideSideFade1300 = false,
  blackOverlay = false,
  customFade,
  tabletOverlay = false,
  bannerCtaBeforeDescription = false,
  bannerCtaClassName = "",
  keypointsAfterButtons = false,
  keypointsStyle = "check",
  keypointsColumns = 2,
  keypointTextClassName = "",
  descriptionClassName = "",
  productShot = false,
  framed = false,
  useMobbannerAlt = false,
  subtitleClassName = "",
  contentClass = "",
  art,
  mobileImageRatio,
  mobileImagePosition = "center",
  mobileImageHeight,
}: BannerProps) {
  const descW = parseMaxW(descstyle);
  // Dark on phones too, unless darkModeDesktopOnly keeps phones light
  const darkPhone = darkMode && !darkModeDesktopOnly;
  // Class for the current mode: light, dark everywhere, or light on phones + dark from 768px (the md: form, written out for Tailwind)
  const onDark = (light: string, dark: string, darkFromMd: string) =>
    !darkMode ? light : darkPhone ? dark : `${light} ${darkFromMd}`;
  const keypoints = (bannerData.keypoints ?? []).filter((p) => p.trim() !== "");
  const keypointList =
    keypoints.length > 0 ? (
      <ul
        className={`mt-5 grid w-full gap-4 ${
          keypointsColumns === 1
            ? "grid-cols-1 xl:mt-6.5 md:gap-y-3"
            : keypointsColumns === 4
              ? "grid-cols-2 xl:mt-52 md:gap-x-6 md:gap-y-5 lg:grid-cols-4"
              : "grid-cols-1 xl:mt-52 md:gap-x-6 md:gap-y-5 md:grid-cols-2"
        }`}
      >
        {keypoints.map((point, i) => (
          <li
            key={i}
            className={`flex gap-2 ${keypointsStyle === "bullet" ? "items-start" : "items-center"}`}
          >
            {keypointsStyle === "bullet" ? (
              <span
                aria-hidden="true"
                className="mt-[8px] size-1.5 shrink-0 rounded-full bg-primary"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-5 w-5 min-w-5 items-center justify-center rounded-full bg-primary"
              >
                <svg
                  width="8"
                  height="6"
                  viewBox="0 0 8 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.75 2.75L2.75 4.75L6.75 0.75"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            )}
            <span
              className={`${onDark("text-primary", "!text-white", "md:!text-white")} text-18 ${keypointTextClassName}`}
            >
              {point}
            </span>
          </li>
        ))}
      </ul>
    ) : null;

  const sourceRef = useRef<HTMLDivElement>(null);
  // darkTone fades: phone image into the copy, then the desktop photo from the copy side
  const tone = darkMode ? darkTone : undefined;
  // Phones only: the photo fade and content box behind the copy
  const phoneTone = darkPhone ? darkTone : undefined;
  const toneFade = tone && `linear-gradient(90deg, ${tone} 0%, ${tone}f0 28%, ${tone}8c 44%, ${tone}00 60%)`;

  // hideOverlayFrom: one class per width, hidden by a media query printed once (see the <style> below)
  const hidePx = hideOverlayFrom && hideOverlayFrom > 0 ? Math.round(hideOverlayFrom) : 0;
  const hideCls = hidePx ? `banner-overlay-hide-${hidePx}` : "";
  const withHide = (cls: string) => (hideCls ? `${cls} ${hideCls}` : cls);
  // overlayFade: the soft white fade, its stops set per screen width (white desktopOverlay only)
  const fade = overlayFade?.length && desktopOverlay && !toneFade && !darkMode ? overlayFadeCss(overlayFade) : null;

  // White ("bg-white") light buttons turn transparent wherever no overlay covers the photo behind the copy,
  // so they don't sit on the photo as a white box. clearFrom: the screen width (px) from which that holds, 0 for never.
  // Not on phones (the copy sits on a panel under the photo), dark banners, art or product shots.
  const clearFrom = (() => {
    if (art || productShot || darkMode) return 0;
    let from: number;
    if (customFade === "none") from = blackOverlay ? Infinity : tabletOverlay ? 1280 : 768; // tablet overlay: 768–1279px
    else if (customFade || desktopOverlay || blackOverlay) from = Infinity;
    else from = sideFadeWide ? Infinity : hideSideFade1300 ? 1300 : 1715; // default side fade ends at 3xl (1715px)
    if (hidePx) from = Math.min(from, hidePx); // hideOverlayFrom removes every overlay from that width
    // The tablet photo carries its own white fade up to xl (1280px), which hideOverlayFrom leaves in place
    from = Math.max(from, bannerData.tabletImage ? 1280 : 768);
    return Number.isFinite(from) ? from : 0;
  })();
  const clearCls = clearFrom ? `banner-btn-clear-${clearFrom}` : "";

  return (
    <section className={`rounded-2xl ${productShot ? "bg-white" : art ? "bg-white lg:bg-transparent" : ""}`}>
      {/* Phones: image on top, fading into the content below. Tablet and up use the background image. */}
      {art && (
        <div className="relative h-[340px] overflow-hidden rounded-t-2xl md:h-[420px] lg:hidden">
          {art}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bottom-[-1px]"
            style={{ backgroundImage: "linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(255 255 255 / 78%) 16%, rgb(255 255 255 / 0%) 44%)" }}
          />
        </div>
      )}
      {!art && !productShot && bannerData.mobbanner && (
        <div className="relative md:hidden ">
          <Image
            src={bannerData.mobbanner}
            width={900}
            height={900}
            sizes="(max-width: 767px) 100vw, 1px"
            quality={imageQuality}
            alt={(useMobbannerAlt ? bannerData.mobbannerAlt : undefined) ?? bannerData.backgroundImageAlt ?? ""}
            className={`w-full rounded-t-2xl object-cover ${mobileImageRatio || mobileImageHeight ? "" : "min-h-[340px]"}`}
            style={
              mobileImageHeight
                ? { height: `${mobileImageHeight}px`, objectPosition: mobileImagePosition }
                : mobileImageRatio
                ? { aspectRatio: mobileImageRatio, objectPosition: mobileImagePosition }
                : undefined
            }
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bottom-[-1px]"
            style={{
              backgroundImage: phoneTone
                ? `linear-gradient(0deg, ${phoneTone} 0%, ${phoneTone}99 14%, ${phoneTone}00 38%)`
                : darkPhone
                ? "linear-gradient(0deg, #0f4aa0 0%, #0f4aa0a6 25%, #0f4aa000 60%)"
                : "linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(255 255 255 / 78%) 16%, rgb(255 255 255 / 0%) 44%)",
            }}
          />
        </div>
      )}
      <div
        className={`xl:min-h-[79.44dvh]  3xl:min-h-[765px] flex items-center w-full rounded-2xl relative ${art ? "lg:bg-white" : ""} ${productShot && framed ? "flex-col md:flex-row" : ""} xl:mt-[11px] md:bg-cover md:bg-right md:bg-no-repeat md:bg-[image:var(--banner-bg)]`}
        style={
          productShot || art
            ? undefined
            : bannerData.backgroundImageAlt
              ? undefined
              : ({
                  "--banner-bg": `url('${bannerData.backgroundImage}')`,
                } as React.CSSProperties)
        }
      >
        {art && (
          <div className="absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden rounded-r-2xl lg:block">
            {art}
            {/* fade from the copy side, as in the design (40% of the art) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[40%] bg-gradient-to-r from-white to-white/0" />
          </div>
        )}
        {!art && !productShot && bannerData.backgroundImageAlt && (
          <Image
            src={bannerData.backgroundImage}
            alt={bannerData.backgroundImageAlt}
            fill
            sizes="100vw"
            quality={imageQuality}
            className={`hidden rounded-2xl object-cover object-right ${bannerData.tabletImage ? "xl:block" : "md:block"}`}
          />
        )}
        {!art && !productShot && bannerData.tabletImage && (
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden rounded-2xl bg-white bg-no-repeat md:block xl:hidden"
            style={{
              backgroundImage: `linear-gradient(90deg, #fff 0%, rgb(255 255 255 / 97%) 64%, rgb(255 255 255 / 60%) 74%, rgb(255 255 255 / 0) 86%), url('${bannerData.tabletImage}')`,
              backgroundSize: "100% 100%, auto 100%",
              backgroundPosition: "0 0, right center",
            }}
          />
        )}
        {productShot && framed ? (
          <div className="relative flex items-center justify-center px-4 pt-4 md:absolute md:px-0 md:pt-0 md:inset-x-auto md:bottom-6 md:right-6 md:top-6 md:h-auto md:w-[44%] lg:right-[50px] lg:w-[42%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bannerData.backgroundImage}
              alt={bannerData.backgroundImageAlt ?? ""}
              fetchPriority="high"
              className="block h-auto w-full max-w-full rounded-2xl object-contain md:max-h-full md:w-auto shadow-[0_18px_40px_rgb(26_46_110_/_0.12)]"
            />
          </div>
        ) : productShot ? (
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-4 h-[300px] rounded-xl bg-[#f8f8f8] bg-[length:72%_auto] bg-center bg-no-repeat md:inset-x-auto md:bottom-6 md:right-6 md:top-6 md:h-auto md:w-[42%] md:bg-[length:74%_auto] md:bg-[position:center_42%]"
            style={{ backgroundImage: `url('${bannerData.backgroundImage}')` }}
          />
        ) : art ? null : customFade ? (
          <div aria-hidden="true" className={withHide("hidden md:block absolute inset-0 rounded-2xl")} style={{ backgroundImage: customFade }} />
        ) : desktopOverlay ? (
          <div
            className={withHide(`hidden absolute inset-0 rounded-2xl ${bannerData.tabletImage ? "xl:block" : "md:block"}${fade ? ` ${fade.cls}` : ""}`)}
            style={{
              backgroundImage: toneFade
                ? toneFade
                : darkMode
                ? "linear-gradient(90deg, #0d418ea1 0%, #0d418ea1 46%, #082c646b 62%, #1253b400 82%)"
                : fade
                ? SOFT_FADE
                : "linear-gradient(90deg, #fff 0%, #fff 46%, rgb(255 255 255 / 70%) 62%, rgb(255 255 255 / 0) 82%)",
            }}
          />
        ) : (
          <div
            className={withHide(`hidden rounded-2xl md:block ${hideSideFade1300 ? "min-[1300px]:hidden" : sideFadeWide ? "" : "3xl:hidden"} -left-13 md:left-0 absolute inset-0 md:max-w-[100%] 2xl:max-w-[90%]`)}
            style={{
              backgroundImage: toneFade
                ? toneFade
                : darkMode
                ? "linear-gradient(270.05deg, #1253b400 .04%, #082c646b 28.62%, #0d418ea1 55.84% 93.96%)"
                : SIDE_FADES[sideFadeVariant],
            }}
          />
        )}
        {tabletOverlay && !art && !productShot && (
          <div
            aria-hidden="true"
            className={withHide("absolute inset-0 hidden rounded-2xl md:block xl:hidden")}
            style={{ backgroundImage: "linear-gradient(90deg, #fff 0%, #fff 50%, rgb(255 255 255 / 75%) 66%, rgb(255 255 255 / 0) 88%)" }}
          />
        )}
        {blackOverlay && <div aria-hidden="true" className={withHide("hidden md:block absolute inset-0 rounded-2xl bg-black/55")} />}
        {hideCls && (
          // React puts this in <head> once per width, however many banners use it
          <style href={hideCls} precedence="default">{`@media (min-width: ${hidePx}px) { .${hideCls} { display: none !important; } }`}</style>
        )}
        {clearCls && (
          // Once per width, like the overlay one above; unlayered, so it wins over Tailwind's bg-white
          <style href={clearCls} precedence="default">{`@media (min-width: ${clearFrom}px) { .${clearCls} { background-color: transparent; } }`}</style>
        )}
        {fade && (
          <style href={fade.cls} precedence="default">
            {fade.css}
          </style>
        )}

        {/* Desktop badge sits in the banner's bottom-right corner (inside the photo frame for productShot) */}
        {bannerData.badge && (
          <HeroBadge
            badge={bannerData.badge}
            className={`absolute z-[2] hidden min-[768px]:flex ${
              productShot
                ? "bottom-12 right-12"
                : "bottom-7 right-[26px] lg:right-[50px]"
            }`}
          />
        )}

        <div
          className={`container relative z-[1] rounded-b-2xl lg:rounded-b-2xl md:!bg-none md:!bg-transparent ${productShot ? "" : darkPhone ? "bg-[#0f4aa0]" : "bg-white"}`}
          style={{
            ...(phoneTone && !productShot ? { backgroundColor: phoneTone } : {}),
            backgroundImage: productShot || phoneTone
              ? "none"
              : darkPhone
                ? "linear-gradient(0deg, #0f4aa0 0%, #0f4aa029 45.14%, rgb(26 43 147 / 64%) 76.96%)"
                : "linear-gradient(0deg,#FFFFFF 0%, #FFFFFF 45.14%, rgba(255, 255, 255, 0) 76.96%)",
          }}
        >
          <div className="">
            <div
              className={`${productShot ? (framed ? "pt-6 pb-4" : "pt-[332px] pb-4") : "pt-2 pb-4"} md:py-52 relative`}
              ref={sourceRef}
            >
              <div
                className={`relative hero-cw-lg-${contentWidthLg} hero-cw-3xl-${contentWidth3xl} ${productShot ? "md:max-w-[52%]" : ""}  ${contentClass}`}
                style={
                  contentMaxWidth
                    ? { width: "100%", maxWidth: `${contentMaxWidth}px` }
                    : undefined
                }
              >
                {bannerData.badge && (
                  <HeroBadge
                    badge={bannerData.badge}
                    className="relative mb-5 w-fit min-[768px]:hidden"
                  />
                )}
                {/* Breadcrumb hidden for now; uncomment to show it again
{bannerData.crumbs && (
                  <nav
                    aria-label="Breadcrumb"
                    className={`mb-52 flex flex-wrap gap-1.5 text-[13px] ${darkMode ? "text-white" : "text-paragraph"}`}
                  >
                    {bannerData.crumbs.map((c, i) => (
                      <Fragment key={i}>
                        {i > 0 && (
                          <span aria-hidden="true" className="opacity-50">
                            /
                          </span>
                        )}
                        {c.href ? (
                          <Link href={c.href} className="hover:text-primary">
                            {c.label}
                          </Link>
                        ) : (
                          // Only the last crumb is the current page; an earlier one without a link is plain text
                          <span aria-current={i === bannerData.crumbs!.length - 1 ? "page" : undefined}>
                            {c.label}
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </nav>
                )} */}
                <div className={`${onDark("", "darkstle", "darkstle-md")} `}>
                  <SectionTag text={bannerData.tag} />
                </div>
                <div className="my-4   md:mt-[26px]">
                  <HeadingTag
                    as="h1"
                    highlightLast={bannerData.highlightLast}
                    className={`${onDark("", "headingstyle", "headingstyle-md")}${darkMode && darkAccentPrimary ? " accentprimary" : ""} text-heading  lg:!whitespace-pre-normal md:!whitespace-pre-line  `}
                    text={bannerData.heading}
                  />
                  {bannerData.subheading && (
                    <p
                      className={`${onDark("text-primary", "!text-white", "md:!text-white")} mt-2 text-[20px] leading-[1.4] tracking-[-0.02em] lg:text-24 ${subtitleClassName}`}
                    >
                      {bannerData.subheading}
                    </p>
                  )}
                </div>
                {bannerCtaBeforeDescription && bannerData.bannercta && (
                  <div>
                    <p
                      className={`text-18 font-medium text-primary tracking-[-3%] py-[3px] ${bannerCtaBeforeDescription ? "mb-2 lg:mb-4" : ""} ${bannerCtaClassName}`}
                    >
                      {bannerData.bannercta}
                    </p>
                  </div>
                )}
                <p
                  className={`${descW.rest} ${descW.hasMaxW ? "cms-maxw" : ""} ${onDark("text-paragraph", "!text-white", "md:!text-white")} lg:text-paragraph text-[16px]  lg:text-[18px] 3xl:text-[24px] leading-[1.625] lg:leading-[1.778] 3xl:leading-[1.334] tracking-[-3%] ${descriptionClassName}`}
                  style={descW.style as React.CSSProperties}
                >
                  <Linked value={{ text: bannerData.description, links: bannerData.descriptionLinks }} />
                </p>
                {!bannerCtaBeforeDescription && bannerData.bannercta && (
                  <div>
                    <p
                      className={`text-18 font-medium text-primary tracking-[-3%] mt-4 lg:mt-6 py-[3px] ${bannerCtaClassName}`}
                    >
                      {bannerData.bannercta}
                    </p>
                  </div>
                )}
                {!keypointsAfterButtons && keypointList}
                <div
                  className={`flex ${keypointsAfterButtons ? "flex-col" : "flex-col-reverse"} md:block`}
                >
                  <div className="flex flex-col md:flex-row items-center gap-4 pt-52">
                    {bannerData.buttons.map((btn, i) => (
                      <CustomButton
                        key={i}
                        text={btn.text}
                        shortText={btn.shortText}
                        mobileText={btn.mobileText}
                        icon={btn.icon}
                        bgButton={clearCls && !btn.dark && btn.bgButton === "bg-white" ? `${btn.bgButton} ${clearCls}` : btn.bgButton}
                        dark={btn.dark}
                        href={btn.href}
                        hoverScroll={btn.hoverScroll}
                        hoverBg={btn.hoverBg}
                        leadingIcon={btn.leadingIcon}
                        hideUrl={btn.hideUrl}
                      />
                    ))}
                  </div>
                  {keypointsAfterButtons && keypointList}
                  {bannerData.bullets && bannerData.bullets.length > 0 && (
                    <ul className="mt-52 grid grid-cols-2 xl:grid-cols-4 gap-x-10 gap-y-3 xl:gap-x-[42px] list-disc pl-8 marker:text-primary">
                      {bannerData.bullets.map((b, i) => (
                        <li
                          key={i}
                          className={`text-18 ${onDark("text-primary", "!text-white", "md:!text-white")}`}
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {bannerData.points && bannerData.points.length > 1 && (
                    <div className="mt-52">
                      <div className="w-full  grid grid-cols-2  xl:flex gap-4  xl:gap-7  3xl:gap-10.5">
                        {bannerData.points?.map((point, i) => (
                          <div key={i} className={`${classpointdes}`}>
                            <p
                              className={`${darkMode && darkAccentPrimary ? (darkPhone ? "!text-[#BFD9FF] md:!text-primary" : "text-primary") : onDark("text-primary", "!text-[#BFD9FF]", "md:!text-[#BFD9FF]")} text-24 variant font-medium !leading-[1.6] lg:!leading-[1.3334] tracking-[-3%] `}
                            >
                              {point.value}
                            </p>
                            <p
                              className={`mt-2 ${onDark("text-paragraph", "!text-white", "md:!text-white")} text-16 font-medium lg:font-normal xl:!whitespace-pre-line`}
                            >
                              {point.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
