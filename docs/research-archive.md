# Research archive

`data/research/source-registry.json` stores sources registered for the application. Dated research packets below also retain exploratory sources; these are not automatically approved for application claims. It records publisher, publication date, officials, companies, reactor types, deployment stages, industry domain, geography, intended use, and a narrow evidence note.

`data/research/search-history.jsonl` is append-only. One line records one search seam: queries, surfaces searched, result, archived source IDs, and gaps.

`data/research/link-check-history.jsonl` is append-only. It distinguishes live, blocked, and dead URLs. A 403 is blocked, not dead.

Rules:

1. Social, commentary, Reddit, and trade press discover leads. They do not set a deployment stage when a regulator, agency, filing, or executed company record exists.
2. `lead-only` means useful but not sufficient for a public tracker claim.
3. `supports-discovery` means an inventory or dashboard that still needs record-level verification.
4. Preserve negative results. A missing vendor award or inaccessible social seam prevents future duplicate searching.
5. Add a new registry record before using a researched URL in the tracker.

## November 30, 2026 research and refresh

- [Refresh report](refresh-2026-11-30.md) and `data/research/refresh-2026-11-30.json`: incremental delta since the November 22 audit; four new records, not a re-audit of all 606 rows.
- [Tracker landscape](research/tracker-landscape-2026-11-30.md) and its same-named JSON in `data/research/`: 11 retained source entries, including explicit access limits.
- [Industry priorities and metric dictionary](research/industry-metrics-2026-11-30.md) and its same-named JSON: 12 DOE/EIA sources and 18 proposed metrics. Definitions are proposals, not newly ingested measurements.
- [Chrome and X findings](research/browser-findings-2026-11-30.md) and its same-named JSON: five sources, direct competitor workflows, three X queries and sampling limits.
- [Three directions and feature plans](redesign-2026-11-30.md), [interactive sketches](redesign-directions.html), and [prep audit](prep-audit-2026-11-30.md).

Do not repeat confirmed gaps without a new access path: NEA live page returned 502;
PRIS/ARIS interactive extraction was empty; the NIA embedded map was not inspected;
NRC pages blocked web retrieval (GovInfo notices remain usable). SMRMap download
metadata was read, but its files were not bulk downloaded or fact-audited. The GLE
November 30 license PDF lead was not readable and was excluded from canonical data.
The newsroom root canary misses sources and cannot certify complete coverage.
Private PPA terms, project budgets, fuel inventories and supplier reservations are
structural disclosure gaps, not evidence of project failure. See packets for exact
URLs and scope. No customer interviews were performed.

The revised 2050 framing is supported by `data/research/target-2050-2026-11-30.json`.
The main plan now includes F17–F20 for target basis, capacity accounting, published
deployment history and industry coverage. The calculator direction is withdrawn. The earlier audience-first recommendation is
superseded; the source studies remain available.

- [December 1 deep dive: reaching 400 GW](research/2050-deep-dive-2026-12-01.md): deployment arithmetic, fleet accounting, delivery gates, policy mechanisms, competitor data boundaries and implementation sequence. Includes [economics](research/deployment-economics-deep-2026-12-01.md) and [fuel/fleet](research/fleet-fuel-deep-2026-12-01.md) evidence briefs.
