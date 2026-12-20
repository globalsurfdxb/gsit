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
