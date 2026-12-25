<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Word case: acronyms, brand names, headings, buttons

Words with a fixed spelling look the same everywhere on the site, through one shared list. Follow this whenever you add or edit page content (data.ts, data.json, components), on any branch.

1. **Check new content for fixed-spelling words.** These are acronyms (UAE, AV, PoE), units (GHz, dB), and brand or product names with their own casing (FortiGate, macOS, ClickShare). If one is used in the content and isn't in `CASE_WORDS` in `app/components/common/caseWords.ts`, add it under the matching group, written in its standard form. Plurals are covered (VLAN also keeps VLANs). Model codes (SIP-T88W, IP67, 4K) need no entry.
2. **Names with one capital go in `NAME_WORDS`**, not `CASE_WORDS`: brands, products and places such as Cisco, Kramer, Dubai. Leave out names that are also everyday words (Teams, Zoom, Edge); add the full name instead ("Microsoft Teams").
3. **Use the shared components; they apply the list.** Section headings: `HeadingTag` (h2 headings get title case from `toTitleCase`). Tags: `SectionTag`. Buttons and CTAs: `CustomButton`. Write content in normal case: don't type ALL CAPS or hand-made title case to get the look.
4. **A new component that forces case with CSS** (`uppercase`, `lowercase`, `capitalize`, `first-letter:uppercase`) must render its text with `keepCaseWords(text)` from `app/components/common/KeepCase`. For text forced to lowercase, like buttons, add `{ names: true }`. Email addresses, web addresses and domains (hello@gs-it.ae, www.gs-it.ae) always keep their case. With `first-letter:uppercase`, drop that class when `startsWithKeptCase(text)` is true, or a label like "hello@gs-it.ae" shows as "Hello@gs-it.ae". A new heading component uses `toTitleCase`, or `toTitleCaseParts` for headings split into parts, from `app/components/common/titleCase.ts`.
5. **Don't change the text itself to fix its case.** The list changes only how words display, so the HTML and SEO text stay as written.
6. **When unsure** whether a word belongs in a list, ask instead of guessing.
7. **Merging branches:** `caseWords.ts` is one plain list shared by every page. In a conflict, keep the words from both sides.

# Share image: OG and Twitter

When you set a page's `og:image` and `twitter:image`, follow this on any branch.

1. **Use the page's mobile banner image** (`mobbanner` in the banner data), even when the SEO handoff gives the desktop banner.
2. **If the page has no mobile banner, use the desktop banner** (`backgroundImage`) instead.
3. **Give the image's real pixel `width` and `height`**, read from the file itself, plus `type` (for example `image/jpeg`) and the `alt` text from the handoff.
4. **Use the same image and alt for both** `openGraph.images` and `twitter.images`.

# Same-page buttons: hide the address on hover

A button or link that jumps to a part of the same page (`#section`, `#enq=…`, `#popup-…`) must not show an address at the bottom of the browser on hover. Follow this on any branch.

1. **Set `hideUrl: true` on same-page CTAs.** `CustomButton` then renders a `<button>` with the target in `data-href`. Clicking it still scrolls, opens the enquiry tab or opens the popup, as before.
2. **It already passes through these components:** `CustomButton` (`hideUrl` prop), banner buttons in `BannerMain` and the CyberSolutions `Hero` (`hideUrl` on each button), `CtaBand` buttons (`hideUrl` on each button), and `OverviewBento` tiles that link as a whole card (`hideUrl` on the tile, which uses `common/HashButton`).
3. **A component that doesn't pass it yet:** add `hideUrl` as an optional prop that defaults to off, so other pages stay the same. For a plain link that isn't a `CustomButton`, use `HashButton` from `app/components/common/HashButton`.
4. **Links to other pages keep their address.** Only `#…` targets are hidden. `hideUrl` does nothing on a normal route or an external URL.

# Long button labels: `shortText`

When a CTA's label is too long to fit on one line in its button, give it a shorter label as well. Follow this on any branch.

1. **Add `shortText` next to `text`.** `CustomButton` shows the full `text` when it fits on one line and swaps to `shortText` only when it would wrap. It measures the real width, so this works at every screen size. The server HTML and search engines always get the full `text`.
2. **Take the short label from the page's own words**, for example "Book a free network assessment" → "Free assessment". Keep the meaning and the target the same.
3. **It already passes through these components:** `CustomButton`, `BannerMain` and the CyberSolutions and ManagedIt `Hero` buttons, `CtaBand`, `ServiceRows`, `Platform`, `ProcPanel`, and the `FactorGroups` and `ProcessOutputs` note buttons. Add it to another component the same way: an optional prop passed through to `CustomButton`.
4. **The button needs a wrapper of its own.** `shortText` measures against the button's parent, so a button sharing a row with another button can't tell when it wraps (for example, banner buttons side by side on large screens).
5. **Leave it off when the label fits.** Without `shortText`, the button works as before.

# SEO updates: ProfessionalService and FAQ schema

Whenever the user gives an SEO task for a page, bring that page's schema in line with these rules too, even if the task doesn't mention schema. Change only the page in the task; never roll this out to other pages unless the user asks.

1. **ProfessionalService: every page has it, except blogs, careers, Contact Us and the store pages.** It comes from `professionalServiceSchema` in `app/components/common/businessSchema.ts`, and the shared layout already prints it (`common/BusinessJsonLd.tsx`). So check that the page shows it exactly once:
   - Don't paste the business block from the handoff. Use `businessRef` for `provider`, `publisher` or `about`.
   - If the page has a business block of its own, remove it and point its references at `businessRef`. Don't add a rating or reviews (`aggregateRating`, `review`) for the business, even if the handoff has them.
   - Pages under a path in `BUSINESS_SCHEMA_EXCLUDED` (`/blogs`, `/careers`, `/contact-it-services-dubai`, `/store`) never get the ProfessionalService schema: not from the layout, and not in their own JSON-LD. Keep that list as it is.
2. **FAQ: the FAQPage schema always comes from the visible FAQ**, through `app/components/common/faqSchema.ts`: `withVisibleFaq(blocks, faqData)`, or `mainEntity: faqQuestions(faqData)`. When FAQs are added, edited or removed, change the page's FAQ data and the schema follows.
   - Never type or paste questions into the schema. If the page has a typed copy, replace it with the helper.
   - If the page shows an FAQ but has no `FAQPage` block, add one with the helper.
   - If the handoff's FAQ schema is worded differently from the visible FAQ, the visible FAQ wins. Say so in the report.
3. **Check and report.** Open the page and confirm it has one ProfessionalService block, and one FAQPage block with the same questions and answers as the visible FAQ. List both in the status report.

# SEO updates: images, links, spelling and schema details

Follow these on every page's SEO update, on any branch, together with the other sections of this file.

1. **Share image:** take it from the banner with `bannerShareImage(banner)` from `app/components/common/bannerShareImage.ts` (real width, height, type and the banner alt). Never type its address, size or alt by hand. The WebPage `primaryImageOfPage` and the Service `image` follow the same banner image.
2. **Share image exceptions:** `/24-7-it-monitoring-noc-dubai`, `/it-outsourcing-dubai`, `/desktop-as-a-service`, `/device-encryption`, `/dlp-solutions` and `/web-application-firewall-dubai` keep their own `-og.jpg`. On another page that has a dedicated OG file, ask first.
3. **The mobile banner stays JPEG**, because it is also the share image and some platforms don't show WebP previews.
4. **Banner alt:** one alt for every screen, in `backgroundImageAlt`, even when the handoff names only the mobile or the desktop file. The same alt goes on the share image.
5. **Check every image by eye.** It must show what its section is about, and its alt must describe what it shows. If the banner or another image was replaced and the handoff alt describes the old picture, write the alt from the new picture and the page's topic, and say so in the report.
6. **Images over 1 MB become WebP**, at full pixel size and with no visible quality loss (the mobile banner stays JPEG, see 3).
7. **Tablet banners with text over the photo** use the tablet fade overlay, like the other pages. Never show the mobile banner on tablet.
8. **Internal links:** use the path the user gives, even if no route in this repo matches it. When the user gives a full address on our own site (www.gs-it.ae or gsit-pink.vercel.app), write only the path.
9. **FAQ answer links** keep the FAQ's default underline; no custom class.
10. **US spelling on the whole page**, whenever the page is updated, without asking. Code keys such as `licence:` stay as they are. WiFi and Wi-Fi are both intentional.
11. **Breadcrumb schema** is switched off site-wide (`SHOW_BREADCRUMB_SCHEMA` in `app/components/common/schemaFilter.ts`). Still write the handoff's breadcrumb into the page data, but don't report it as missing and don't switch it on.
12. **Robots:** the whole site is noindex until go-live. Any new robots setting uses `siteRobots()` from `app/components/common/site`.
13. **Each page has its own SEO file.** Keep a page's meta title and description, OG/Twitter fields and schema (`jsonLd`, Service details) in a separate SEO file for that page, and have the page import it; the page content stays in its data file. For a component shared by several pages, use one file per page, for example `app/components/CctvEnvironment/seo/<page-slug>.ts` next to `data/<page-slug>.ts`. CCTV pages follow `/outdoor-cctv-camera-setup-dubai`: the SEO file exports `pageSeo` (type `EnvPageSeo`), the data file exports `data` (type `EnvPageContent`), and `page.tsx` joins them as `{ ...content, ...pageSeo }`. A component that serves only one page keeps its own `seo.ts`. Apply this from the next page you update; don't move existing pages unless asked.
14. **Flag what you notice.** If something else on the page looks wrong (a link, schema, alt or content fit), report it as a short point. Don't fix it unless asked.

# Banner layout: bullets, stat grid and CTAs

Whenever you work on a page, look at its hero banner data (for example `banner` in the page's data file). Bullets are the points between the description and the buttons (`keypoints`, or the same list under another name). The stat grid is the row of stats under the buttons (`points`, for example "14+ years / Deployments across the UAE"). Follow this on any branch.

1. **Bullets and a stat grid: remove the bullets.** A banner never has both. Keep the stat grid, delete the bullets, and list the removed bullets in the report.
2. **Bullets but no stat grid: tell the user.** Leave the banner as it is. The user shares it with the SEO team, who will turn the bullets into a stat grid. List the bullets in the report.
3. **No bullets and no stat grid: tell the user.** Leave the banner as it is. The user shares it with the SEO team.
4. **A stat grid and no bullets** is correct. Nothing to report.
5. **Only one CTA: tell the user.** Most banners have two buttons. If the banner has one, name the page and the button; the user shares it with the SEO team. Don't add a button yourself.
6. **No links in the banner description: remove them.** If the description text has an internal link (`descriptionLinks`, or the same list under another name), delete the link and keep the text exactly as it is. This applies even when the SEO handoff asks for the link. List each removed link (its text and address) in the report.

Put each one in the status report as its own item.

# SEO files: one per page

All of a page's SEO (head tags and JSON-LD) lives in its own SEO file, and the route's `page.tsx` only imports it. A later SEO update then needs only that file, plus the page's data file when visible content changes. Follow this on any branch.

1. **Where the file goes.**
   - Folder with one page: `app/components/<Folder>/seo.ts`.
   - Folder with several pages: `app/components/<Folder>/seo/<page-slug>.seo.ts`, for example `app/components/CctvEnvironment/seo/retail-store-cctv-solutions-dubai.seo.ts`. The slug matches the route folder and the data file name.
2. **What it exports.** `<pageName>Metadata` and `<pageName>JsonLd()`, for example `retailStoreCctvMetadata` and `retailStoreCctvJsonLd`. If the share image needs async work (`bannerShareImage`), export an async function for the metadata instead, and call it from the page's `generateMetadata`.
3. **What goes where.**
   - The SEO file: meta title and description, canonical, robots, OG and Twitter tags, the share image with its alt and size, the breadcrumb label, and all schema values and blocks. Page URLs and `@id`s use `canonicalUrl` (live domain), and the FAQPage uses the helper in `common/faqSchema.ts`.
   - The data file: only visible page content, including banner alt text and FAQs.
   - `page.tsx`: no SEO text or schema. It exports the metadata, prints the JSON-LD script and renders `Index`. Export the metadata from `page.tsx`, never from `Index.tsx`: Next.js reads it only from the route.
4. **Reference.** `app/components/AvProgramming/seo.ts` with `app/(user)/av-programming/page.tsx` shows the structure; it is older, so take its URLs and FAQ schema from the rules here, not from it. For a folder with several pages, see the CCTV retail example in point 1.
5. **Pages not in this form yet.** When the user gives an SEO task for a page that isn't in this form, move that page's SEO into its SEO file as part of the task. Only that page: never convert other pages unless the user asks.
   - If the shared type of the page's data requires SEO fields (such as `seo` and `service` in `EnvPageData`), give that data file a content-only type (such as `EnvPageContent`) instead of changing the shared type.
   - Leave shared SEO helpers (such as `CctvEnvironment/seo.ts`) where they are for the pages that still use them.
6. **Moving SEO changes no output** except the updates the user asked for. Before the move, save the page's `<head>` tags and JSON-LD from the local site, then compare them after and report any difference.
7. **The other rules still apply** inside the SEO file: "Share image: OG and Twitter", "SEO updates: ProfessionalService and FAQ schema" and "Page update from a path".

# Page update from a path: report and checks

When the user gives a page path (for example `/microsoft-365-migration-service`) with details to update, follow this on any branch.

1. **Update only that page.** Find the route under `app/(user)/<path>/page.tsx` and the data/SEO files it imports, and apply the given details there. Don't change other pages.
2. **Never guess.** Use only the text, values, images and sizes the user gave or that can be read from the repo or the files themselves (for example image width and height). If something is missing or unclear, ask, or mark that item "Not completed" with the reason. Don't invent content, URLs, numbers or alt text.
3. **Business schema: ProfessionalService only, never on the page itself.** GS IT is described once, as a `ProfessionalService` (a more specific kind of `LocalBusiness`, so it covers both), and the shared layout prints it on every page except the excluded ones in rule 1 above (`app/components/common/BusinessJsonLd.tsx`).
   - If the handoff includes a `LocalBusiness` or `ProfessionalService` block, don't add it to the page. No page has a `LocalBusiness` block, the home page included; never add one.
   - Where the page's schema mentions the business (`provider`, `publisher`, `about`), point to the shared block with `businessRef` from `app/components/common/businessSchema`. Never copy the name, address or phone into the page.
   - If a page still has a `LocalBusiness` block of its own (for example from another branch), remove it.
4. **Never commit or push.** Leave every change uncommitted; the user commits and pushes.
5. **Verify before reporting.** Run the checks that apply (at least `npx tsc --noEmit` on the project, and lint on the changed files) and re-read each changed value against the given details.
6. **End with a status report**, one row per requested item:
   - **Completed**: done, with the file it's in.
   - **Not completed**: not done, with the reason (missing detail, unclear, blocked).
   - **Error**: a check failed, with the error output.
   - **Verification**: which checks ran and their result.
   Then one overall line: **Status: Completed** only if every item is completed and every check passed; otherwise **Status: Error** or **Status: Not completed**.
