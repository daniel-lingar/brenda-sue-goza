# Brenda Sue Goza — Missing, Clarksville, Arkansas

## Update — 5 December 2026: corrected external version swapped in

On 5 December 2026 Bret directed swapping in the corrected external HTML/CSS/JS version he pasted (the version with the fixes he had asked that other AI for), replacing the earlier Muse-built draft files.

Fixes in the swapped-in version:
- Correct image filenames: brenda-goza-c1975.png, christopher-goza-c1975.jpg, brenda-goza-state-record-189-screenshot-2026-12-02.png.
- Blood red removed from styles.css (no #8B0000); the unverified badge is now charcoal/ivory.
- Stray "6>" in the case-file table of contents fixed.
- Full disclaimer banner added at the top of both pages, with the mailto link to lingardaniel1@gmail.com.
- Stylesheet link bumped to styles.css?v=15 for cache-busting.
- The garbled §01 sheriff's case cell was rewritten in clear wording; all facts preserved, no new facts added.

The external README was NOT used (it wrongly claimed READY FOR PUBLICATION). The new 12-section case-file.md (591 lines) was kept as-is. The pre-swap draft files are backed up in draft-pre-swap-2026-12-05/.

Publication still requires Bret's separate explicit authorization. Nothing has been pushed.


## REDESIGN DRAFT — NOT PUBLISHED

This directory is a **draft redesign** of the public case file, built
December 2026. It has **not** been pushed to GitHub and is **not** live.
The live site is still the earlier edition at
`daniel-lingar/brenda-sue-goza`, branch `main`, head
`4016ed43bf9f683eb5d5488b4ffc781da788cdc7`.

Brenda Sue Goza, 18, and her infant son Christopher Adam Goza disappeared
from their home in Clarksville, Johnson County, Arkansas, on
**Sunday, December 7, 1975**. Both are still listed missing.

## What this draft is

A presentation redesign of the existing website, following the master
redesign prompt: professional historical research archive, restrained
palette (deep charcoal, dark navy, warm ivory, soft white, muted antique
gold, subtle gray), no sensational true-crime styling, no horror graphics,
no blood-red, no excessive animation, no decorative clutter.

Source of truth: the live repo files at head `4016ed43`, re-fetched from
GitHub and diffed against the local copy before use — all five files
(`index.html`, `case-file.html`, `case-file.md`, `styles.css`,
`README.md`) were byte-identical to the local copy, and the head had not
moved. The draft was copied from those files; the live local copy was
not edited.

## Files in this draft

| File | Purpose |
|---|---|
| `index.html` | Redesigned homepage — 10 sections |
| `case-file.html` | Redesigned case file — 12 sections |
| `styles.css` | New shared stylesheet (light archive theme) |
| `script.js` | New shared script: elapsed-time counter, copy buttons, mobile nav toggle, back-to-top, table-of-contents highlighting |
| `README.md` | This file |
| `case-file.md` | Rewritten 5 December 2026 to the new 12-section structure, matching `case-file.html` section by section. All substantive content preserved. The pre-redesign version is kept locally as `case-file-pre-redesign-2026-12-04.md` and remains recoverable in Git history. |
| `images/` | Original photographs only, unchanged: Brenda (Charley Project), Christopher (Arkansas Never Forgotten, record 84), and the state-record 189 screenshot (2 December 2026). No AI-generated or stock photographs. |

## Homepage — 10 sections

1. Case introduction (hero + scope)
2. Brenda Sue Goza — individual profile
3. Christopher Adam Goza — individual profile
4. Brief case overview (at-a-glance table, the verbatim NamUs sentence, key correction)
5. Historical timeline — preview (4 anchor events, full timeline in the case file)
6. Official missing-person records (record cards for NamUs MP73810, state record 189, state record 84; what is not settled)
7. Research and documentation (contents of the 12-section case file; unverified-material warning)
8. The comprehensive case file (link to `case-file.html`)
9. Source directory (clean URLs, no tracking parameters)
10. Contact and information (Johnson County Sheriff's Office tip card)

## Case file — 12 sections (old → new)

| New | Title | Source material |
|---|---|---|
| §01 | Case Overview | Old §1 The Case, plus the scope callout |
| §02 | Brenda Sue Goza — Individual Profile | Old §2, Brenda part (photo, facts, mole screenshot) |
| §03 | Christopher Adam Goza — Individual Profile | Old §2, Christopher part |
| §04 | Disappearance and Historical Timeline | Old §3 Timeline, reformatted as a vertical timeline (8 dated items, gap marked) |
| §05 | Official Missing-Person Records | Old §4 The Evidence, in full |
| §06 | Family History and Genealogical Research | Old §11 The Family Tree, in full, plus old §9 unverified material as a clearly labelled UNVERIFIED RESEARCH subsection |
| §07 | Historical Research and Public Records | Old §7 The Judge, in full |
| §08 | Locations, Properties, and Geographic Research | Old §9 property leads, in full; residence address is an open question (see §11, question 2) |
| §09 | Investigative Leads and Reported Information | Old §5 Persons of Interest, in full, plus old §9 marriage-record search, in full |
| §10 | Conflicting Information and Record Discrepancies | Old §8, in full, preceded by a new discrepancies register (10 rows, each built only from conflicts already stated in the case file) |
| §11 | Unanswered Questions | Old §6 Open Questions, in full (14 questions + the Cosolo comparison) |
| §12 | Source Documentation and References | Old §10 Sources, in full, plus a source directory table and the tip/contact card |

All 12 suggested sections had supporting material, so none was left out.

## Evidence labels

Material carries one of these labels only where the material supports it:
**OFFICIAL RECORD** (NamUs, Arkansas Never Forgotten), **DOCUMENTED
HISTORICAL INFORMATION** (court records, gravestones, obituaries),
**REPORTED INFORMATION** (secondary sources, public discussion),
**UNVERIFIED RESEARCH** (family material in §06), **UNRESOLVED
QUESTION** (discrepancies and open questions).

## Discrepancies documented (not reconciled)

- Brenda's age: 18 (NamUs, state record) vs 21 (Charley Project, Doe
  Network); an older copy of the NamUs record itself also carried 21.
- Cheek mole: state record 189 lists “Moles — Cheek (face),
  nonspecific”; NamUs says “No Information Entered”; the family does
  not recognise a mole.
- Agency case number: A011-080 (NamUs direct read, 30 November 2026)
  vs blank in the readable copy; Christopher's record drops the hyphen
  (A011080); Doe Network records it as “N/A”; unverified with JCSO.
- Christopher's NamUs number: none found; state record 84 only.
- Duplicate numbers MP10072, MP10215, 22-00629 (also 2017-8474):
  look like legacy/aggregator duplicates, not confirmed.
- Felix Sr. death date: 7 vs 9 September 1960.
- Felix Jr. death date: 11 vs 15 October 1989.
- William Thomas Goza–Ada Williams marriage: 13 vs 12 May 1886; Ada's
  dates carry a second variant.
- Brenda's birth date: none published in any verified record; birth
  year 1957 in listings, month disputed (August vs 8 September).
- Sheriff's contact / case owner: (479) 754-7810 and “SVU Det. Jennifer
  McLemore” in older listings vs (479) 754-7724; current assignment
  unconfirmed.

## Preservation — what was kept, what changed, what was not kept

**Kept, in full:** every substantive paragraph, list, table, photograph,
caption, source, question, and discrepancy from the old `index.html`
and `case-file.html`. Content was reorganised and reformatted only.
The NamUs circumstances sentence is quoted verbatim, as before.

**Changed, and why:**
- Section numbering: old §§1–11 → new §§01–12. All internal
  cross-references (`§4`, `§9`, `#s4`, `case-file.html#s9`, …) were
  remapped to the new numbers. Wording that referred to the old
  numbering (for example “Nothing in §9 is case-record fact”) now
  refers to the new section (“Nothing in the unverified research
  section is case-record fact”).
- “Eleven sections” is now “Twelve sections” (the reorganisation adds
  a section by splitting the old §2 and §4 material into separate
  profiles and records sections).
- Old §8 title “Why It Don't Add Up” is retained as a subtitle in §10;
  the section heading is the prompt's “Conflicting Information and
  Record Discrepancies”.
- The disclaimer is the professional wording already live (compiled
  from independent public-record research; not an official record;
  errors may be present; corrections to
  `lingardaniel1@gmail.com`), larger, at the top of both pages.
- Design: light archive theme replaces the dark case-file theme;
  `styles.css?v=14`; shared `script.js` replaces the inline scripts.
- New presentation text, written only from facts already in the case
  file (no new facts): the discrepancies register in §10, the
  homepage record cards in §06, the cross-reference boxes, the
  timeline status labels (“Dated event”, “Gap in the public record”),
  and the §08 burial-places paragraph (places already stated in §06
  and §07). These need Bret's check before any push.
- Obvious typos only were corrected; no substantive wording was
  changed except the section-reference remapping above and the
  professional rendering of the disclaimer.

**Not kept as separate pages:** nothing substantive was deleted. The
old homepage contents list and the old case-file table of contents are
replaced by the new 12-section contents; the old inline scripts are
replaced by `script.js` (same behaviour).

## Verification performed on this draft

- Repo head verified with GitHub `list_commits` before building:
  `4016ed43`, unchanged from the last known head.
- All five source files re-fetched with `get_file_contents` and diffed
  against the local copy: byte-identical.
- Tag balance checked for both HTML files with an HTML parser: no
  unclosed or stray tags, no duplicate ids, all internal anchors
  (`#c01`–`#c12`, `#h01`–`#h10`, `#ft-n1`–`#ft-n9`, `#top`) resolve.
- `node --check script.js`: passes.
- Stylesheet braces balanced (214/214); every CSS class used in the
  HTML is defined in `styles.css`.
- Content coverage checked paragraph-by-paragraph against the old
  files: every substantive block is present in the draft. Remaining
  differences are the section renumbering, the timeline's
  date/text/status split, and the contents-list replacement — no
  substantive block is missing.
- No `utm_source` parameters anywhere; all external links are the
  clean URLs from the master prompt. No excluded personal names and no false-claim terms appear in either page. “Franklin” appears only where the
  original text says not to use it, and in “Franklin County” /
  “Franklin D. R. Goza” as in the original.
- No invented facts, dates, names, relationships, developments, or
  conclusions were added. No DOB and no Christopher NamUs number are
  stated anywhere, because no verified record read so far establishes
  them.

## What still needs Bret's decision before any push

Bret approved the redesign on 5 December 2026: (1) the redesign as a whole, 10-section homepage and 12-section case file, subject to final quality review; (2) the light archive design, warm ivory / dark navy / antique gold, with selected dark navy sections for contrast; (3) the §10 heading “Conflicting Information and Record Discrepancies” with “Why It Don't Add Up” kept as subtitle; (4) the new presentation text, provided it is supported by existing research; (5) rewriting `case-file.md` to the new 12-section structure — done 5 December 2026, with the pre-redesign version kept as `case-file-pre-redesign-2026-12-04.md` in the draft directory.

Two small reference fixes were made during the final audit: stale old-numbering references “(see §4)” and “(see §2)” in the timeline were corrected to §05 and §02 in `case-file.html` and `index.html`, and the same three stale references in the markdown were corrected to §01 / §02 / §06.

Nothing in this directory is published. Pushing it to GitHub (`daniel-lingar/brenda-sue-goza`, branch `main`) is a separate step and needs Bret's explicit go-ahead for that exact publish. A push was attempted on 5 December 2026 on his word “push” and was declined at the approval prompt; the draft was completed instead and no push has been made.

## The record, in one sentence

NamUs MP73810 gives the full circumstances text as a single sentence:
*“Brenda and her infant son disappeared from their residence in
December of 1975.”* That is all the public record says about what
happened.

## The key correction

Most retellings say it is “unclear whether the son was ever located.”
That is wrong. Christopher is still listed missing under **his own
separate open record** — Arkansas Never Forgotten record 84, same date,
same agency, same sheriff's case number A011080.

## Tips

Johnson County Sheriff's Office, 301 Porter Industrial Road,
Clarksville, AR 72830, **(479) 754-7724** (business line;
(479) 754-2200 is the jail line). Sheriff's case A011-080. NamUs
MP73810.

## Sources

NamUs MP73810 (direct read 29 Nov 2026) · Arkansas Never Forgotten,
Brenda record 189 and Christopher record 84 (checked live 2 Dec 2026)
· Doe Network 4130DFAR · Charley Project · Missing Persons Map ·
CrimeWatchers. Full source list in the case file, §12.

*Redesign draft, December 2026 — not yet published. Built from the
public edition of 29 November 2026; corrections 30 November 2026;
corrections 2 December 2026; restructured 2 December 2026; family tree
added 3 December 2026; disclaimer revised 4 December 2026.*

## Restoration — 5 December 2026

At Bret's direction the missing pieces from the pre-swap draft were restored into the swapped (corrected external) version: the homepage elapsed-time counter, the record-cards section, the 12-section case-file listing plus the separate Comprehensive Case File section (homepage back to 10 sections), the §01 Scope / What is withheld / Evidence rule callout, the §05 Correction 2 December 2026 bullet, and the two missing homepage source links (NamUs search, CrimeWatchers). The §02/§03 Full record paragraphs were already present in the swapped case file, reformatted, and were left as-is. Elapsed-counter code was restored in script.js; .elapsed, .callout, .case-list and .table-scroll styles were added to styles.css in the current palette, and all tables were wrapped in .table-scroll. Nothing was pushed; publication still requires Bret's separate explicit authorization.
