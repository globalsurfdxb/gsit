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

1. **ProfessionalService: every page has it, except the careers and blog pages.** It comes from `professionalServiceSchema` in `app/components/common/businessSchema.ts`, and the shared layout already prints it (`common/BusinessJsonLd.tsx`). So check that the page shows it exactly once:
   - Don't paste the business block from the handoff. Use `businessRef` for `provider`, `publisher` or `about`.
   - If the page has a business block of its own, remove it and point its references at `businessRef`. If that block has a rating or reviews, ask first.
   - If the page is under a path in `BUSINESS_SCHEMA_EXCLUDED` (such as `/store`) and isn't a careers or blog page, add `professionalServiceSchema` to that page's own JSON-LD. Leave the shared list as it is.
2. **FAQ: the FAQPage schema always comes from the visible FAQ**, through `app/components/common/faqSchema.ts`: `withVisibleFaq(blocks, faqData)`, or `mainEntity: faqQuestions(faqData)`. When FAQs are added, edited or removed, change the page's FAQ data and the schema follows.
   - Never type or paste questions into the schema. If the page has a typed copy, replace it with the helper.
   - If the page shows an FAQ but has no `FAQPage` block, add one with the helper.
   - If the handoff's FAQ schema is worded differently from the visible FAQ, the visible FAQ wins. Say so in the report.
3. **Check and report.** Open the page and confirm it has one ProfessionalService block, and one FAQPage block with the same questions and answers as the visible FAQ. List both in the status report.

# Banner layout: bullets, stat grid and CTAs

Whenever you work on a page, look at its hero banner data (for example `banner` in the page's data file). Bullets are the points between the description and the buttons (`keypoints`, or the same list under another name). The stat grid is the row of stats under the buttons (`points`, for example "14+ years / Deployments across the UAE"). Follow this on any branch.

1. **Bullets and a stat grid: remove the bullets.** A banner never has both. Keep the stat grid, delete the bullets, and list the removed bullets in the report.
2. **Bullets but no stat grid: tell the user.** Leave the banner as it is. The user shares it with the SEO team, who will turn the bullets into a stat grid. List the bullets in the report.
3. **No bullets and no stat grid: tell the user.** Leave the banner as it is. The user shares it with the SEO team.
4. **A stat grid and no bullets** is correct. Nothing to report.
5. **Only one CTA: tell the user.** Most banners have two buttons. If the banner has one, name the page and the button; the user shares it with the SEO team. Don't add a button yourself.
6. **No links in the banner description: remove them.** If the description text has an internal link (`descriptionLinks`, or the same list under another name), delete the link and keep the text exactly as it is. This applies even when the SEO handoff asks for the link. List each removed link (its text and address) in the report.

Put each one in the status report as its own item.

# Page update from a path: report and checks

When the user gives a page path (for example `/microsoft-365-migration-service`) with details to update, follow this on any branch.

1. **Update only that page.** Find the route under `app/(user)/<path>/page.tsx` and the data/SEO files it imports, and apply the given details there. Don't change other pages.
2. **Never guess.** Use only the text, values, images and sizes the user gave or that can be read from the repo or the files themselves (for example image width and height). If something is missing or unclear, ask, or mark that item "Not completed" with the reason. Don't invent content, URLs, numbers or alt text.
3. **LocalBusiness / ProfessionalService schema: don't implement it on the page.** The business block is printed site-wide by the shared layout (`app/components/common/BusinessJsonLd.tsx`). If the handoff includes a `LocalBusiness` or `ProfessionalService` block, leave it out of the page's `jsonLd` and point to it from the common component instead: import from `app/components/common/businessSchema` (`businessRef` for `provider`/`publisher`/`about`, or `BUSINESS_ID`; `businessSchema()` only where a standalone item is truly needed). Never copy the business details into the page.
4. **Never commit or push.** Leave every change uncommitted; the user commits and pushes.
5. **Verify before reporting.** Run the checks that apply (at least `npx tsc --noEmit` on the project, and lint on the changed files) and re-read each changed value against the given details.
6. **End with a status report**, one row per requested item:
   - **Completed**: done, with the file it's in.
   - **Not completed**: not done, with the reason (missing detail, unclear, blocked).
   - **Error**: a check failed, with the error output.
   - **Verification**: which checks ran and their result.
   Then one overall line: **Status: Completed** only if every item is completed and every check passed; otherwise **Status: Error** or **Status: Not completed**.
