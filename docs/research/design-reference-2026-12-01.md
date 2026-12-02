# Nuclear website references, December 1, 2026

The user’s only fixed visual rule is no eyebrows. The purpose is a navigable
website tracking the path to 400 GW, with a chart and government actions. A chart
is appropriate; user-entered scenario calculators remain outside this direction.

## References inspected

| Site | Observed treatment | Useful here | Limit |
| --- | --- | --- | --- |
| [X-energy](https://x-energy.com/) | Oversized white type, deep navy surfaces, compact navigation and a bright accent | Strong hierarchy and a small color palette | Do not copy its eyebrow, brand font or image assets |
| [Oklo](https://oklo.com/) | Architectural reactor imagery and compact navigation above distinct technology/project content | Make project records easy to enter from the national view | Rendered plant imagery conveys a design, not completed construction |
| [TerraPower](https://www.terrapower.com/) | Large type, floating navigation and an immersive dark opening | Clear scale and generous space | Initial loader, motion and cookie banner limited the hero inspection |
| [Radiant](https://www.radiantnuclear.com/) | Web-readable company content | A further reference for reactor and factory distinctions | Chrome encountered Cloudflare; no claim of a completed visual review |

Exact homepages were opened with web tools. Headless installed Chrome was used
for screenshots and computed styles through existing Playwright, because the
native interactive browser-control tool was unavailable. No dependencies were
installed, and no access challenge was bypassed. Screenshots are local research
scratch files under `/tmp/nuclear-reference-*`, not redistributed site assets.

## Choice

A photographic campaign approach would create atmosphere, but verified reactor
photos are not an adequate national progress measure. A dense table-first design
would support comparison but bury the 2050 question. The selected direction puts
a custom SVG capacity chart first, with dark green surfaces, ivory text, a lime
recorded series and an orange dashed reference. The government panel uses a
contrasting light surface. No decorative label sits above a heading.

Fission 2050 is a working name. The other naming ideas remain in
[the naming note](../name-options.md); no trademark or domain clearance is implied.

## Implemented interaction

- Tracker, Projects and Government pages, with source and target detail pages.
- Recorded-history view with an explicitly expanded 90–100 GW axis; long-horizon
  view starts at zero and shows an illustrative linear path to 400 GW.
- Policy selector showing mechanism, conditions, source, date and scope. Numeric
  bars use source-described scope only. No switch invents a causal GW uplift.
- All 28 canonical project records, searchable by name/developer/location and
  filterable by region and reactor role. Detail pages retain source and event date.
- Explicit wrapper foreground/background, keyboard focus and skip link, responsive
  labels, and no sideways page scrolling at tested mobile/tablet/desktop widths.

The shared generator writes both `docs/redesign-directions.html` and
`public/tracker.html`. The existing site links to the public tracker; this is not
an unannounced migration of the older dossier pages. Those remain available.
