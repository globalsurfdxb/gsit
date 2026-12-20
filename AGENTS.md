<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Word case: acronyms, brand names, headings, buttons

Words with a fixed spelling look the same everywhere on the site, through one shared list. Follow this whenever you add or edit page content (data.ts, data.json, components), on any branch.

1. **Check new content for fixed-spelling words.** These are acronyms (UAE, AV, PoE), units (GHz, dB), and brand or product names with their own casing (FortiGate, macOS, ClickShare). If one is used in the content and isn't in `CASE_WORDS` in `app/components/common/caseWords.ts`, add it under the matching group, written in its standard form. Plurals are covered (VLAN also keeps VLANs). Model codes (SIP-T88W, IP67, 4K) need no entry.
2. **Names with one capital go in `NAME_WORDS`**, not `CASE_WORDS`: brands, products and places such as Cisco, Kramer, Dubai. Leave out names that are also everyday words (Teams, Zoom, Edge); add the full name instead ("Microsoft Teams").
3. **Use the shared components; they apply the list.** Section headings: `HeadingTag` (h2 headings get title case from `toTitleCase`). Tags: `SectionTag`. Buttons and CTAs: `CustomButton`. Write content in normal case: don't type ALL CAPS or hand-made title case to get the look.
4. **A new component that forces case with CSS** (`uppercase`, `lowercase`, `capitalize`, `first-letter:uppercase`) must render its text with `keepCaseWords(text)` from `app/components/common/KeepCase`. For text forced to lowercase, like buttons, add `{ names: true }`. A new heading component uses `toTitleCase`, or `toTitleCaseParts` for headings split into parts, from `app/components/common/titleCase.ts`.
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
