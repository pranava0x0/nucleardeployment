# Deployment Core: product brief

Deployment Core examines how the United States could reach 400 GW of nuclear
capacity by 2050: the fleet retained, additions required, annual deployment pace,
and constraints on delivery. Project, finance, fuel and policy research support
that national capacity question. It is an independent public research product.

## Current product

The site combines a dated national fleet baseline, a selected advanced-reactor
sample, project/company dossiers, financing and buyer research, federal actions,
and a worldwide fission-family reference. It is not a national project census.
The company race board is one comparison view, not an enduring product constraint.

The November 30 redesign options and feature plans are in
[docs/redesign-2026-11-30.md](docs/redesign-2026-11-30.md). They are proposals,
not a claim that the whole product has shipped. The chart-led tracker is generated
at `public/tracker.html` and mirrored at `docs/redesign-directions.html`. It uses
Tracker, Projects and Government navigation on mobile, tablet and desktop. The
2050 goal organizes the capacity chart, projects and sourced policy mechanisms.
User-entered calculators are not the product. Retain the shared evidence foundation.

## Editorial invariants

- Separate the 400 GW total-capacity goal from additional GW, measured fleet data
  and user assumptions. Retirements subtract; uprates add only their increment;
  renewals retain capacity. Do not stack overlapping project-stage bands.
- Separate company, reactor design, site project, reactor unit, agreement and
  program. Name the entity and inclusion rule behind every count.
- Keep technology, regulatory, commercial, financial and physical progress
  distinct. A design approval, materials license, environmental review and
  permission to operate a particular reactor are different decisions.
- Criticality and thermal power do not establish commercial electric output.
  Groundbreaking does not by itself establish nuclear safety-related construction.
- Preserve units, currency, cost basis, observation period and source date.
  MWth, MWe, annual MWh, gross/net ratings and storage peaks are not interchangeable.
- Preserve conditional terms. Corporate cash, equity raised, grants, loan ceilings,
  closed debt, draws and plant budgets are separate financial frames.
- Publish only what the cited document supports. Keep company targets distinct
  from achievements and label our assessments. Unknown is not zero or absent.
- Every material claim needs a source and date. Store source, capture and review
  dates separately. A partial refresh does not reset the full-review date.
- Do not calculate a universal readiness or success-probability score from sparse
  public evidence. Show the outstanding decisions and missing information.

## Architecture

Static TypeScript/JSON records feed React App Router pages. `vinext` provides the
local/Workers build; `next build` produces the GitHub Pages export. Production
Pages deployment runs on pushes to `main`; see the workflows for actual targets.
There is no live database or runtime ingest behind the public tracker. Generated
feeds and metadata derive from the same records. Do not add a backend until a
specific workflow requires it.

[AGENTS.md](AGENTS.md) is the work guide, [DESIGN.md](DESIGN.md) covers presentation,
and [REFRESH.md](REFRESH.md) covers data maintenance. Keep these files short and
current. Put historical findings in dated research or issue records, not new
universal rules. Prior versions are retained in Git.
