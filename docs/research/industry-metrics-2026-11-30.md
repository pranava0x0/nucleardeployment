# Industry priorities and measurable metrics — 2026-11-30

> Product framing updated: the [revised plan](../redesign-2026-11-30.md) centers on 400 GW by 2050. Earlier workbench/brief/buyer recommendations below are superseded; source observations remain useful.


## Scope and method

This is a redesign research note for Deployment Core, not a market forecast or a
project ranking. It reuses the financing and BD research packs, but retains only
primary DOE/EIA publications for national metrics and primary DOE project pages
for finance examples. NRC pages were searched for licensing, environmental, and
public-participation evidence; the site returned 403 to direct retrieval on
2026-11-30, so those pages are recorded as blocked seams rather than cited as
evidence below. Every retained source was opened/read. Exact excerpts and source
metadata are in `data/research/industry-metrics-2026-11-30.json`.

The design implication is deliberately narrow: show a project as a sequence of
separately evidenced constraints — commercial commitment, finance, licensing,
fuel, construction/delivery, grid, and operations — rather than treating an
announcement, permit, financing indication, or capacity target as deployment.

## What each audience needs to decide

| Audience | Decision | Evidence that changes it | Do not substitute |
| --- | --- | --- | --- |
| Analysts / investors | Is there evidence the project can move from plan to financed, buildable asset? | Binding offtake, equity committed, financial close/draw, license/permit status, supplier/fuel readiness, actual schedule/cost revision | LOIs, conditional commitments, vendor target COD, modeled LCOE |
| Developers / buyers | What must be true before a power purchase can be delivered? | Host/site and grid path, license and environmental milestones, fuel form/allocation/fabrication, first-core and supplier evidence, accountable next gate | “licensed design” as site approval; DOE test authorization as commercial NRC permission |
| Policy / public | Which capacity can arrive soon, at what public commitment and local exposure? | Operating/restarted/uprated MW, actual generation, loan close and public support, environmental review/participation record, waste-storage status | Announced GW, conditional funding as cash, a generalized community-acceptance score |

## Priority findings for the redesign

1. **Commercial and financing status must be two fields, not one.** DOE describes its $17.5B AP1000 facility as a *conditional* commitment whose technical, legal, environmental, and financial conditions must be met before definitive documents and funding; it also records upfront equity as a condition. A closed loan and actual disbursement are materially different states: the Palisades record distinguishes a $1.52B closed loan from $251.9M drawn as of the fourth disbursement. [DOE supply-chain loans](https://www.energy.gov/articles/department-energy-announces-american-nuclear-supply-chain-loans?trk=article-ssr-frontend-pulse_little-text-block), [DOE Palisades disbursement](https://www.energy.gov/articles/doe-approves-fourth-loan-disbursement-restart-palisades-nuclear-plant)

2. **The first delivery constraint is an orderbook plus delivery control, not a technology label.** DOE says the first projects need a committed orderbook and calls on-time/on-budget delivery within ±20% essential. It quantifies the scale-up bottlenecks: fuel, N-stamp/forging capacity, skilled labor, licensing throughput, and spent-fuel disposition. The tracker should make each one visible only where it has a project-specific source; national benchmarks provide context, not a readiness score. [DOE Liftoff](https://www.energy.gov/sites/default/files/2025-07/LIFTOFF_DOE_Advanced-Nuclear.pdf#page=8), [DOE Liftoff update](https://www.energy.gov/sites/default/files/2025-07/LIFTOFF_DOE_Advanced-Nuclear-Update.pdf#page=61)

3. **Fuel is a deployability gate with public signals, but not public inventories.** DOE’s allocation page describes supply gaps and publishes conditional allocation selections and a review process requiring schedule and fuel-use capability evidence. Its July 2026 general availability language is not a November inventory measurement; the November 24 H Canyon update describes future supply preparations, not deliveries. Allocation is not fuel delivery, a qualified core, or a commercial supply contract. [DOE HALEU allocation](https://www.energy.gov/ne/us-department-energy-haleu-allocation-process), [DOE HALEU process PDF](https://www.energy.gov/sites/default/files/2025-08/HALEU%20Allocation%20Process%2008282025%20%28Final%29_0.pdf#page=3)

4. **Existing-fleet output is the most comparable near-term outcome series.** EIA publishes daily unit status/outages and monthly reactor generation/capacity, while EIA-860M reports preliminary proposed, existing, retired, and cancelled unit inventory. These can support a clearly bounded restart/uprate and fleet-output view; they do not validate early advanced-reactor schedules or commercial terms. [EIA nuclear data](https://www.eia.gov/nuclear/data.php), [EIA-860M](https://www.eia.gov/electricity/data/eia860m/)

5. **Grid, water, community, and waste should be represented as evidence ledgers, not universal scores.** EIA can supply historical plant output, generator status, and (for covered plants) cooling-water data. It does not supply a universal interconnection queue position, site-specific water permit, tribal/community consent, or spent-fuel plan for proposed projects. Such claims need docket, ISO/RTO, state-permit, or project-document sources per site.

## Metric dictionary

Status labels: **Public / automatable** means a recurring primary dataset is available; **Public / curated** means project-by-project primary documents are required; **Private or sparse** means display only if the counterparty files it; **Do not score** means the field is useful evidence but should not be collapsed into a numeric readiness rating.

| Field | Definition / unit | Entity grain | Primary source and refresh | Availability | Coverage caveat / formula |
| --- | --- | --- | --- | --- | --- |
| `commercial_instrument` | Strongest instrument plus stated MW/MWe and term: executed PPA/contract, deposit, framework, LOI, or none | Project–buyer pair | Counterparty filing/release; event-driven | Public / curated | Null undisclosed terms; never sum unlike classes as “contracted MW.” |
| `capital_stack_status` | Equity, debt facility, public support: amount, instrument, and state (conditional/closed/drawn) | Project or financing vehicle | Lender, borrower, DOE/LPO record; event-driven | Mixed | Store committed and drawn separately; no aggregation of loans, grants, tax credits and conditional facilities. |
| `fid_or_equivalent` | Dated board/owner authorization to proceed, with source wording | Project | Owner SEC/utility/project filing; event-driven | Private or sparse | No standard U.S. disclosure; do not call a grant, site selection, or construction permit FID. |
| `regulatory_gate_and_schedule` | Application/acceptance/review/permit/operating authority plus published milestone date | Project–application | NRC docket/decision; event-driven | Public / curated | Split design, site, construction and operating permissions; schedule is not predicted COD. |
| `environmental_participation_record` | EIS/EA stage and scoping/comment/hearing notices/dates | Site–application | Lead-agency docket; event-driven | Public / curated | Process evidence, not a “community support” score; water, EJ and tribal issues remain site-specific. |
| `fuel_requirement_and_allocation` | Fuel form plus HALEU state: none/requested/selected/allocated/delivered | Design or recipient–project | Applicant/DOE; event-driven | Public / curated | A DOE selection is not delivery, usable form, qualified fabrication, or reload security. |
| `fuel_supply_evidence` | Executed enrichment/conversion/fabrication/transport/storage evidence, quantity/form/date | Project–supplier link | Contract, DOE award, NRC license; event-driven | Private or sparse | Exact inventory, price and delivery schedule are usually confidential. |
| `supply_chain_readiness` | Named long-lead/component/fabrication award and stated delivery milestone | Project–supplier link | Procurement/utility/vendor record; event-driven | Public / curated | Do not turn national N-stamp counts or a factory claim into project readiness. |
| `workforce_indicator` | Project headcount or national sector hiring indicator | Project or national context | Labor agreement/filing; DOE USEER annually | Mixed | National hiring difficulty is context, not a site labor forecast. |
| `construction_status` | Site work / nuclear construction / module fabrication / first concrete / complete, with date | Project | Regulator/owner evidence; event-driven | Public / curated | Define event; groundbreaking is not regulated nuclear construction. |
| `schedule_baseline_and_revision` | Public operation date baseline and dated revisions | Project | Owner/utility/regulatory record; event-driven | Private or sparse | `slip_days = revised − prior baseline`; a target alone is not performance. |
| `cost_baseline_and_revision` | Comparable total or overnight estimate, currency-year/basis, and revisions | Project | Owner/utility/regulatory record; event-driven | Private or sparse | `growth_pct = (latest / original − 1) × 100`; never mix overnight, all-in, and LCOE. |
| `net_capacity_mw` | EIA net summer/nameplate capacity, MW | Generator | EIA-860 annual / EIA-860M monthly preliminary | Public / automatable | Best for surveyed units ≥1 MW; early projects may not appear or may revise. |
| `operating_output` | Net MWh, capacity factor, daily percent output/outage amount | Generator or reactor | EIA-923 monthly + EIA daily; recurring | Public / automatable | Prefer the published series. A derived factor requires net generation and time-aligned, time-weighted rated capacity over the same period, with eligibility rules matching the selected methodology; year-end capacity is not a valid universal denominator. |
| `restart_uprate_life_extension_state` | Planned/licensed/financed/refurbishment/operating; incremental MW or renewed term | Existing unit | NRC, EIA, lender/operator; event-driven | Public / curated | Treat restart, uprate and license renewal as distinct interventions. |
| `interconnection_status` | Queue, study, agreement, upgrade responsibility, energization date | Project–ISO/RTO link | ISO/RTO queue/agreement; periodic | Public but fragmented | Queue position is not energization guarantee; coverage/fields vary. |
| `water_and_cooling_evidence` | Cooling source/technology, permit and reported withdrawal/consumption | Plant/site | EIA historic data + permits; annual/event-driven | Mixed | Historical data may not cover proposed designs; generic intensity is not a permit proxy. |
| `spent_fuel_storage_disposition` | Onsite storage, interim contract, repository path, or none disclosed | Reactor site | NRC/DOE/site license record; event-driven | Public / curated | National policy is not project disposition; do not claim a solution generically. |

## Recommended product structure

1. **Verified gates ledger (default project view):** the latest verified achievement, next required gate, responsible party, source date, and blocker. Include a small finance row with separate commercial instrument, equity, debt status, and drawdown fields.
2. **Dependency strip (not a score):** licensing; site/environment; fuel; supplier/manufacturing; grid; construction; operations. Each displays `evidenced`, `not yet evidenced`, or `not publicly disclosed`, with its own source.
3. **Existing-fleet outcome panel:** EIA-backed operating/restarted/uprated capacity, generation, capacity factor, and daily outage status. Keep it visually separate from the advanced-project sample.
4. **National constraints context:** DOE benchmarks for workforce, fuel and supply chain, explicitly labelled scenario requirements rather than current project inventory.

### What not to ship as a headline metric

- A single “readiness,” “bankability,” “community acceptance,” or “deployment probability” score: inputs are non-comparable, sparsely disclosed, and would hide the next required decision.
- Aggregate announced GW, generic orderbook GW, or LOI capacity beside operating MW without a stage boundary.
- Average cost, schedule, or LCOE across different reactor classes, scope definitions, currencies/years, or pre-/post-financing estimates.
- A fuel-security percentage based on a DOE selection; allocation, enrichment, conversion, fabrication, transport, first-core qualification, and reloads are different gates.
- Interconnection queue rank, target COD, or permit status presented as physical delivery.

## Data feasibility and seams

**Currently reusable/automatable:** EIA daily operating status/outage, monthly generation, EIA-860M preliminary generator inventory, and annual generator characteristics provide a sound operations/fleet baseline. DOE publishes program-level HALEU selection and national workforce/supply-chain context. Those sources can be refreshed on their stated cadence, preserving source date and revision status.

**Requires project-level curation:** instrument type/capacity, construction and regulatory milestones, public support, supplier awards, fuel contracts, interconnection agreements, environmental process, water permits, and waste arrangements. The public record is episodic; a null must mean “not publicly evidenced,” not “absent.”

**Generally private or not comparable:** financial model inputs, equity paid-in and debt drawn outside public lenders, executed tariff/PPA prices, collateral, cash burn, supplier capacity reservations, labor productivity, exact fuel inventory and price, detailed construction percent complete, and utility interconnection cost allocation. Do not estimate them to fill a card.

**Blocked/excluded seams (2026-11-30):** direct web-tool retrieval of several NRC licensing, environmental-review, waste, and public-involvement pages returned 403 although search results exposed current summaries. They were excluded from the retained source set; future refresh should use NRC docket documents or manual browser capture rather than treating a 403 as a negative finding. IEA/NEA material was not added: the selected U.S. DOE/EIA primary sources already covered the product’s U.S. metric feasibility, and this pass was intentionally capped rather than broadened into an international forecast.

## Source coverage note

Twelve sources are retained. Their claims support feasibility and definitions, not every individual project fact. A redesign should keep the current project-level source discipline: one source must support the exact displayed claim, source capture date must remain visible, and conditional/target language must not be normalized into achieved status.
