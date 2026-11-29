# Design notes — Brenda Sue Goza case file site

Restyle of 29 November 2026. The design system was adopted from the
28 November 2026 deep-dive page — design only. None of that page's facts
were carried over: it said Franklin not Felix, Oct 15 not Oct 11, and that
no Christopher photo exists. All facts here come from the public case file
(`case-file.md`, current as of 29 November 2026). No factual wording,
section numbering, or verified/unverified labelling was changed by this
restyle. Both pages share one stylesheet, `styles.css`.

## Tokens

- `--bg #f2f1ed` warm paper · `--surface #fbfaf7` cards · `--surface-2 #eceae3`
- `--ink #211d18` · `--ink-soft #4c463d` · `--ink-faint #7d7668`
- `--line #d5d0c3` · `--line-strong #b3ac9a`
- `--accent #7c211c` oxblood — links, section badges, the stamp, callout
  borders, the tip-card phone underline. `--accent-soft #f3e3e0`.
- `--gold #8a6d1f` / `--gold-soft #f1ead3` — warnings only (the §7 box).
- `--unknown #5c6670` / `--unknown-soft #e6e9ec` — "not settled" items.
- `--shadow: 0 1px 2px rgba(33,29,24,.06), 0 8px 28px rgba(33,29,24,.07)`.
- Dark mode: `prefers-color-scheme: dark` redefines the same tokens
  (bg `#16140f`, surface `#201d17`, ink `#ede7da`, accent `#e08a80`,
  gold `#d3af5e`). Nothing else changes for dark mode.

## Fonts

Source Serif 4 (body/display), Archivo (sans headings), IBM Plex Mono
(labels, IDs, numbers) — loaded from Google Fonts in each page's `<head>`,
with system fallbacks (Georgia / system sans / system mono), so the pages
still work offline.

## Components

- **Filebar masthead** — mono uppercase, 3px double rule underneath.
- **Hero** — huge 900-weight serif title, sub, rotated bordered "stamp"
  ("Still missing — both of them"), and an elapsed counter (JS counts
  years/months/days since 7 December 1975; the 51st anniversary is
  7 December 2026).
- **Person cards** — surface card with shadow, mono role line, big name,
  mono accent status line, photo in a slightly rotated bordered frame
  (fixed height so both photos match), facts as definition-list rows
  with mono uppercase `dt`.
- **Record-quote** — surface card, 5px accent left border, big italic
  quote, mono attribution. Used for the verbatim NamUs sentence.
- **Callout** — same card treatment, normal-weight text. Used for the
  Scope block and the key correction.
- **Unknown-grid** — "what is not settled" cards with mono "?" markers.
- **Gold warn box** — the §7 unverified-family-material notice.
- **Listings table** — stacks into labelled cards under 699px (via
  `data-label` attributes); no sideways scrolling.
- **Tip card** — dark ink background, big mono phone number, copy
  buttons (JS, in-page feedback, no dialogs).
- **Sources list** — mono "Verified" tags on the entries the case file
  itself describes as a direct read / checked live / verified real.
- **Sticky TOC** on the full case file (§1–§8 + Sources, `#s1`…`#s8`,
  `#sources`); collapses to a bordered box at the top under 900px.
- **Footer** — 3px double top rule, mono small text.
- **Print stylesheet** — hides TOC/nav/actions, strips backgrounds,
  appends URLs after links.

## The five highest-impact changes

1. **One accent, warm paper.** The slate-blue `#2c3e50` stylesheet is
   gone entirely; the palette is now warm paper + oxblood, with gold
   reserved for warnings. The header is no longer a solid colour block —
   the filebar, hero type, stamp, and cards carry the design.
2. **Hero with stamp and elapsed counter.** The case now opens like a
   document, not a plain page: huge title, the rotated "Still missing —
   both of them" stamp, and a live count of the time since 7 Dec 1975.
3. **Person cards with photos.** Brenda's and Christopher's photos sit
   in rotated bordered frames inside their cards, at equal height, side
   by side. Christopher's original is small (94×204) and is upscaled to
   match — it will look softer; there is no sharper copy.
4. **Tables stack instead of scrolling.** The at-a-glance table becomes
   labelled cards on phones; nothing scrolls sideways.
5. **Tip card and verified sources.** The dark tip card (big phone
   number, copy buttons) and mono "Verified" tags make the actionable
   and the checked parts of the file visible at a glance.

## How to tweak

- **Accent colour:** change `--accent` (and `--accent-soft`) in `:root`
  in `styles.css`. Everything coloured follows automatically.
- **Fonts:** `--serif` / `--sans` / `--mono` in `:root`; the Google
  Fonts link is in each page's `<head>`. Keep the fallback chains.
- **Column width:** `.wrap` max-width (68rem) caps the whole page.
- **Photo height:** `.photo-frame img` (300px, cards) and
  `.photo-row img` (420px, case file §1) set the matched photo heights.

## Verification done

- Word-level diff of the rebuilt `case-file.html` against `case-file.md`:
  no wording lost or added (restructuring into cards/quotes only; the
  blockquote attribution and the "Verified" tags repeat words already in
  the file). See the build script's own output.
- All nine TOC anchors resolve to matching section IDs; §7 still reads
  "UNVERIFIED family material".
- Both photos referenced on both pages with explicit `width`/`height`.
- No `#2c3e50` left in `styles.css`; no facts imported from the old
  deep-dive page (no "Franklin" as fact, no Oct 15, no "no photo" for
  Christopher, no Sheriff Tom Hughes, no Brenda state record 192).
- Build: `python3 build_case_file.py` (in `files/`) regenerates
  `case-file.html` from `case-file.md`. Re-run it after any edit to the
  markdown; do not hand-edit the generated HTML.
