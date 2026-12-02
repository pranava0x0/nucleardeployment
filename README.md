# Deployment Core

Deployment Core is an evidence-led tracker for U.S. nuclear deployment. It separates announcements from binding commitments, licensing, physical construction, criticality, operation, and replication.

The site separates the U.S. commercial fleet baseline from the selected advanced-reactor sample. EIA’s October 2026 Monthly Energy Review reports 94 year-end operable units, 96,880 MWe net summer capacity, 784.781 TWh net generation, and 17.7% of U.S. electricity for 2025. The 18-company sample carries 420 MWe in documented builds, 620 MWe permitted without documented physical nuclear work, 680 MWe under review, 336 MWe contracted or funded for development, and 37,060 MWe announced. These frames overlap and are never added together. The new `/fission` reference covers 13 reactor families, historical hybrids, and research configurations. The 139-claim sourcing audit is documented in [the audit report](docs/claims-audit-2026-11-22.md).

The current release is a research-backed tracked set: 28 sourced projects and 26 company records, including all 11 initial Reactor Pilot Program projects. It is not yet a complete national census.

## What is included

- The race board: per-company capacity in seven evidence bands, with a fixed one-gigawatt line on every bar, a type-to-narrow filter, and a sticky band key
- A headline stat strip: operational, being built, on executed actions, and announced megawatts as four separate frames that are never summed
- An updates page: every dated proof and capital event, newest first with sources, plus every project's next gate and owner, with an RSS feed
- Company race dossiers: funding in separate frames, licensing, physical progress, pipeline, and company-stated targets beside the regulator-documented state
- National overview and eight-stage deployment pipeline
- Linked company names inside every active pipeline stage
- Company directory and sourced company detail pages
- DOE program labels that separate the Reactor Pilot Program, Nuclear Energy Launch Pad, ARDP, DOME, and Project Pele
- Five tracked 2026 criticality records: four government-reported and one company-reported
- Filterable deployment directory
- Project pages with latest evidence, next gate, owner, blocker, and confidence
- Regional location ledger with project links
- Four-order federal-action crosswalk
- DOE program inventory
- Capital ledger that keeps closed, conditional, and appropriated support separate
- Supply-chain dependency view
- Public methodology, definitions, and limitations, including the roster rule, the band definitions, and why a DOE authorization is not an NRC license

## Run locally

```bash
npm ci
npm run dev
```

Use the local URL printed by the development server.

## Verify

```bash
npm test
npm run lint
npm run test:pages
```

## Check the data

```bash
npm run data:check
```

Validates every source, confirms `public/llms.txt`, `public/sitemap.xml`,
`public/robots.txt`, and `public/feed.xml` match the data, and reads the built
pages for model-register words. `npm run data:press` lists records still citing
trade press; `npm run data:links` re-checks that every source resolves. The
full procedure is in [REFRESH.md](REFRESH.md).

## Publish

Every push to `main` builds, verifies, and deploys the static export with GitHub Actions. The project-path checks prevent broken assets and links on GitHub Pages.

Live site: <https://pranava0x0.github.io/nucleardeployment/>

## Data and source rules

The current dataset lives in `app/data.ts`, `app/financing-data.ts`, `app/bd-data.ts`, and `app/fission-data.ts` with its imported evidence packets. Every public record must have a direct HTTPS source and a specific next action. Primary regulator and agency sources outrank company reporting. No record may imply that criticality equals electricity generation or commercial operation.

Race capacity carries its own rules, enforced by tests: a megawatt sits in exactly one band, the strongest state its evidence supports; test reactors and critical experiments contribute zero megawatts; a company-stated target never moves a megawatt between bands; and binding and non-binding capacity are never summed. Per-company research packs are in `docs/research/`.

See `docs/research-foundation.md` for scope, taxonomy, research gaps, user journeys, and the expansion plan. See `backlog.md` for next work.

## November 30 research and planning

The [incremental refresh](docs/refresh-2026-11-30.md) adds four records without changing capacity totals. The [redesign study](docs/redesign-2026-11-30.md) compares three views of the 400 GW-by-2050 objective and specifies 20 features; [interactive sketches](docs/redesign-directions.html) make the alternatives concrete. The redesign is proposed, not deployed. The [prep audit](docs/prep-audit-2026-11-30.md) explains which instructions were retained or retired.
