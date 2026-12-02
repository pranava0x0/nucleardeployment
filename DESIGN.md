# Deployment Core: presentation contract

This describes the current interface, not a permanent visual identity. The
[November 30 directions](docs/redesign-2026-11-30.md) may replace its composition.
Use this file for presentation work; the CSS remains the token source of truth.

## Current visual system

The 2050 tracker uses dark green surfaces, ivory text, lime recorded capacity and
an orange dashed reference path, with a light government-action panel. Existing
dossier pages retain their paper/navy styling. System sans-serif type and aligned
numbers are shared. Fission 2050 is the current working name; final naming is open.
No eyebrows: do not add decorative overlines above headings.
Paint the preview content wrapper explicitly with matching background and text
colors; a dark host canvas must not show through a light design. Dense rows should
remain readable: body text starts at 15px and data labels at 13px. Avoid decorative
hero panels that push the useful comparison below the first screen.

## Information hierarchy

- Use visible Tracker / Projects / Government navigation and linked detail pages.
  The site is for browsing deployment information, not entering scenario inputs.
- Lead with the 2050 goal and dated deployment quantities. Project and news
  views explain contributions to that goal; they do not replace it.
- National fleet observations and the selected advanced-reactor sample are
  separate frames. Show units, denominator, observation period and source.
- On projects, show achieved event, next required decision, responsible party,
  conditions and source. Separate targets from observations.
- Keep the complete company board available. Filters/sort must preserve a route
  back to the full set. Main comparison facts begin visible; disclosures may hide
  supporting detail. Direct section links reveal any closed ancestors.
- Preserve independent capacity bands and their text definitions. Never stack
  overlapping frames or imply a universal progress percentage.
- `Regulatory review` is licensing paperwork, not an issued permit or physical
  progress. Test agreements belong with agreements, not completed tests.
- A location ledger is sufficient until verified coordinates add value. Show
  location precision if a map is introduced; never invent exact points.

## Interaction and access

One semantic DOM, keyboard-operable controls, visible focus on both light and dark
surfaces, descriptive links, labeled inputs and a skip link. Status needs text or
patterns alongside color. Maintain 4.5:1 normal-text contrast and 3:1 relevant
non-text/focus contrast. Touch targets are at least 44px under coarse pointers.
Inputs on mobile are at least 16px. Avoid page-level sideways scrolling; render
annual series as labeled values on narrow screens. Verify actual viewport sizes,
starting with tablet, then 375×812 and 1280×800.

## 11.1 Editorial

Use concrete quantity/subject headings: “400 GW by 2050”, “Required additions”,
“Retirements by 2050”. Avoid paired teaser headings, invented audience/frequency
subtitles, and boilerplate explaining that the screen is a design concept. Put
prototype status in the footer and source/assumption notes next to their numbers.
Use factual sentence-case headings and direct sentences. Avoid slogans, tiny
uppercase eyebrows, repeated explanatory warnings, body-copy emoji and decorative
metaphors. Units and important conditions belong with the value. Source quotations
remain exact; our explanatory copy follows `scripts/audit-prose.mjs`.

## 11.2 Metadata and weight

Page titles and descriptions describe actual contents. Source dates, record review
dates and build dates have different meanings. Sitemap dates reflect relevant
record changes. Reuse server-rendered content; ship client code only for needed
interaction. No new fonts, chart library, map library or external runtime requests
without a demonstrated feature need and the normal dependency review.

Retired layout decisions and generic CSS tutorials remain in Git history. New
regressions belong in tests and `issues.md`, not a growing list of universal rules.
