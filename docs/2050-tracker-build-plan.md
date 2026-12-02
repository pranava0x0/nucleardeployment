# 2050 tracker: delivered view and next features

December 1, 2026. This supersedes the calculator direction. The visible tracker
uses existing evidence and an explicit reference path; it is not a fleet forecast.

| Feature | Current implementation | Next implementation and acceptance condition |
| --- | --- | --- |
| National capacity chart | Five EIA annual observations; linear reference to 400 GW; exact data table and basis disclosure | Import subsequent EIA editions without replacing historical editions. Accept only after CSV series/period/unit checks and an explicit revision diff. |
| Fleet additions and losses | Separate explanations of retention, uprates, restarts, new builds and retirements | Introduce unit IDs and dated interventions with baseline-inclusion flags. Require conservation: opening fleet + additions − retirements = closing fleet on one capacity basis. |
| Government action tracker | Eight sourced actions with mechanism, scope, conditions and overlap | Add action-to-project/unit relationships, funding-state history and agency decision dates. A program aggregate and its children must never both enter a total. |
| Policy effect on delivery | Source-stated scope bars; no invented causal capacity | Build a sourced schedule model only after unit coverage exists. Separate observed outcomes from analyst scenarios; publish assumptions, counterfactual and sensitivity before drawing policy uplift lines. |
| Project directory | All 28 canonical projects, search, region/role filters, detail routes | Add independent financing, licensing, fuel and construction event histories. Preserve unknowns and publish capacity coverage, rather than an opaque readiness score. |
| Delivery pace | An illustrative average net-addition rate | Add dated completions and cancellations on a consistent basis. Show gross builds, uprates, retirements and net growth separately; do not infer annual output from nameplate ratings. |
| Fuel constraints | Paducah license and NRC review guidance with explicit remaining work | Add facility/product/assay/output-unit schema and specific reactor fuel dependencies. License, installed production capability and delivered qualified fuel remain separate states. |
| Responsive navigation | One semantic document, three main destinations, project deep links, Back, keyboard access | Migrate the rest of the dossier pages after design review; preserve existing URLs. Recheck narrow layout, text contrast, source links and filter history on each route. |
| Evidence refresh | Local captures, registered sources and shared source traversal | Replace derived newsroom roots with explicit watch URLs and a review queue. Show last successful read, pending candidate and content support separately. |

The near-term priority is the unit/intervention ledger. It is the prerequisite
for explaining how much of the 2050 gap is backed by actual projects, what might
retire, and which government actions could change the delivery schedule.

## December 1 deep-research refinements

The [deep dive](research/2050-deep-dive-2026-12-01.md) supplies evidence and
counterexamples for the sequence below. Delay and retirement arithmetic is an
analyst sensitivity, separate from the observed chart and project schedules.

| Priority | Deliverable | Required fields and acceptance |
| --- | --- | --- |
| 1 | National unit ledger | EIA generator/unit IDs, NRC crosswalk, net/gross/nameplate basis, annual edition and baseline membership. Reconcile summed units to the same national series; publish unresolved difference and coverage. |
| 2 | Dated intervention ledger | Unit ID, event type, source/event/review dates, incremental MW, original and revised delivery window. Renewal adds zero; restart already in baseline adds zero to that stock; thermal output stays separate. |
| 3 | Policy relationships | Program parent, child award, affected unit/project, funding state, conditions, dates and law edition. Prevent parent/child double counts and separate selected, conditional, closed and drawn finance. |
| 4 | Six-project delivery pilot | Independent offtake, design, licensing, financing, construction, grid and fuel events. Preserve unknowns; do not invent readiness scores or delivery probabilities. |
| 5 | Fuel dependencies | Assay, chemical form, facility, qualification, first core/reload, quantities and delivery evidence. Award/allocation cannot satisfy a delivered-fuel gate. |
| 6 | Dated comparisons and export | Cost currency/price year/scope, old/new schedules, source metadata and coverage. Historical cancelled projects do not become a universal failure rate. |

Credit support must store applicable law and qualification conditions; the IRS
overview's phase-out wording differed from the inspected statute. Review rules
against the actual edition before attaching credit values to a project. NRC agency
review progress must remain separate from construction progress. No policy-uplift
curve should ship before its counterfactual, overlap handling and schedule evidence.
