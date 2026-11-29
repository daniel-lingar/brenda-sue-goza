# Design notes — Brenda Sue Goza case file site

Restyle of 29 November 2026. Visual and structural pass only: no factual
wording, section numbering, or verified/unverified labelling was changed.
All pages share one stylesheet, `styles.css`.

## The five highest-impact changes

1. **One shared stylesheet, one accent.** Both pages now link `styles.css`
   instead of carrying their own inline styles. The palette is grayscale
   plus exactly one muted accent (deep slate blue `#2c3e50`). Every coloured
   element — links, section badges, callout borders, the top bar — reads
   that one variable, so the site can't drift into mismatched colours.
2. **A real document header.** Case number + jurisdiction in monospace
   small caps, the name as a large serif heading, a one-line status
   ("Missing since 7 December 1975 · Johnson County, Arkansas"), and a
   "Records verified 29 November 2026" line in a tinted callout box, with a
   1px rule separating header from content.
3. **Sticky table of contents on the full case file.** `case-file.html`
   has a left sidebar TOC linking to §1–§8 and Sources via anchor IDs
   (`#s1` … `#s8`, `#sources`). Under ~900px it collapses to a bordered
   box at the top; the content stays fully usable on mobile.
4. **Tables, callouts, and quotes rebuilt as document components.** The
   at-a-glance table now uses only horizontal row rules and a subtle zebra;
   the key correction is a left-bordered tinted callout; the verbatim NamUs
   sentence is a blockquote; "what the record does NOT show" is a
   definition list (bold term + explanation); §-numbers render as small
   monospace badges in the accent colour.
5. **Print-ready and accessible.** A `@media print` stylesheet hides the
   TOC and navigation, strips backgrounds, and appends URLs after links.
   All text/background pairs pass WCAG AA (body 16.7:1, muted text 7.2:1,
   accent on paper 10.5:1, white on accent 11.0:1). Links have a visible
   `:focus-visible` outline; the photo carries explicit `width`/`height`
   so it never shifts the layout.

## How to tweak

- **Accent colour:** change `--accent` in `:root` in `styles.css`
  (and `--accent-tint` / `--accent-ink` if you want a matching pale tint).
  Everything coloured follows automatically. The brief allows slate blue
  `#2c3e50` (current), oxblood `#7a2e2e`, or forest `#2d4a3e`.
- **Fonts:** `--font-serif` (body) and `--font-sans` (headings) are system
  fallback chains only — no webfonts are loaded, so the site works
  offline and in print.
- **Column width:** `--col-max` (760px) caps the content column;
  `--measure` (68ch) caps prose line length. Change either in `:root`.
- **Spacing:** `--s1` … `--s7` are the 8/16/24/32/48/64/96px scale.
  Section tops use `--s6` (64px).

## Verification done

- Word-level diff of the rebuilt `case-file.html` against `case-file.md`:
  no wording lost or added (only markdown syntax and the restructured
  verbatim-sentence label, which survives as the blockquote attribution).
- All nine TOC anchors resolve to matching section IDs.
- Contrast ratios computed for every text/background pair (see above).
- No gradients, no emoji, no decorative icons, no external fonts.
- Print and responsive checks: TOC collapse at ≤900px and the print
  stylesheet are in the CSS; live rendering at 360/768/1280/1600px was
  checked in the browser after the push.
