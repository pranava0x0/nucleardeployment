# Fleet retention and fuel-chain constraints — 2026-12-01

## Scope and method

This is an evidence brief for the United States’ 400 GW-by-2050 capacity question, not a forecast and not a claim that any policy creates capacity. It reviews (1) retention, retirement, renewal, restart and uprate accounting and (2) uranium through qualified fuel. It first reused the fleet packet and metric dictionary in `data/research/fleet-2026-11-22.json` and `docs/research/industry-metrics-2026-11-30.md`, then opened seven live federal sources. Three NRC pages were also opened but returned 403; they are recorded below as access gaps, not evidence of a plant status.

The archive’s latest comparable year-end stock is **94 operable units and 96.880 GWe net summer capacity at 2025-12-31** (EIA MER series, captured 2026-11-22). That is a net-summer, licensed-unit stock—not a gross rating or instantaneous output. If the 400-GW goal is explicitly assumed to mean net-summer GWe, its difference from 96.880 GWe may be shown as an arithmetic **scale comparison**; it is not an observed official new-build gap, because retention, retirement, uprates, restarts and the target frame still need assumptions. The archive also notes that an operable unit may be in a prolonged shutdown.

## Fleet: retain the capacity accounting boundaries

### Unit-level ledger

The canonical grain should be a **reactor unit**, tied to EIA generator identifiers where possible. Retain these separately:

| Field | Unit / allowed values | Accounting treatment |
|---|---|---|
| `net_summer_mw` | MW; EIA observation date/version | Fleet stock only; never a project design rating. |
| `license_original_expiry`, `license_renewed_expiry`, `timely_renewal_continuation_status`, `slr_application/decision` | date plus docket/issuer | Authorization and regulatory state, not a retirement decision. An expiry date alone does not settle authority while a timely renewal is pending; record that status and the docket. |
| `owner_retirement_intent`, `permanent_cease_operations_date`, `decommissioning_state` | dated, sourced text/event | A stated intent is not cessation; cessation is not the same as a license expiry. |
| `restart_state` | proposed / licensing / refurbishment / authorized / operating | For physical return-to-power, require operating evidence and corroborating generation. For the operable-capacity stock, check whether the unit is already included in the EIA baseline before adding any MW. |
| `uprate_increment_mw` | pre/post net-summer MW, effective date, method | Add only `post − pre` once. A renewal retains capacity and has a zero-MW increment. |
| `generation_mwh`, `outage_state` | recurring EIA period/value | Outcome evidence; do not annualize a single outage-day percentage. |

This avoids three common overlaps: (a) renewal capacity counted as new capacity, (b) restart capacity counted both as retained and added, and (c) an uprated unit counted at post-uprate MW plus its increment. A unit that was permanently shut and later returns belongs in the restart ledger until it produces again; its MW appears once in the chosen stock; a restart may already belong to the EIA operable baseline. A restart is not a new build.

### Renewals and retirements through 2050

An operating-license expiry does not establish an owner’s economic decision to operate, and an owner retirement notice is not physical cessation. It also cannot alone settle operating authority when a timely renewal is pending. Capture all three conditions. Initial- and subsequent-renewal records must distinguish application, acceptance, review, issued renewal, timely-renewal continuation, and later operation. Direct access to each of the three NRC pages tested here was blocked, so this pass does **not** publish a 2050 unit-retention count or sum application MW. A future refresh should capture the associated ADAMS decisions or a browser-readable NRC docket before setting any unit’s `slr_*` field.

Palisades illustrates the boundary rather than proving a completed restart: do not infer operating capacity from a restart application, transfer, loan, exemption, or a license that has not expired. The direct NRC facility page was blocked in this pass. Verify return-to-power with an NRC status report and EIA operating/generation data before changing an operating-fleet total.

## Fuel: measure flows, stocks, and qualified product separately

EIA’s 2025 survey is the best current fleet-scale observed flow, but its uranium-equivalent units must not be relabeled as tonnes of finished fuel. Owners/operators purchased **46.9 million lb U3O8e**, delivered **32.0 million lb U3O8e** of natural-uranium feed to enrichers, bought **13.0 million SWU**, and loaded assemblies containing **40.9 million lb U3O8e**. Its **170 million lb U3O8e** year-end commercial inventory is an ownership stock across conversion, enrichment, or fabrication at domestic or foreign facilities—not a physically co-located usable inventory and not “years of fuel.” [EIA Uranium Marketing Annual Report](https://www.eia.gov/uranium/marketing/?stream=top)

For each reactor/design, use these distinct gates:

1. `fuel_assay_class`: current LWR LEU (about 5% U-235) versus HALEU (>5% and <20% U-235); record exact design requirement where public. DOE’s enrichment-program page describes its program band as 5–19.75%, which should not redefine the general category. Assay alone does not describe the chemical form or a qualified assembly.
2. `u3o8_supply`, `uf6_conversion`, `enrichment_swu`, and `deconversion`: each with supplier, quantity, contract/delivery date, and public evidence state. Conversion turns U3O8 into UF6; enrichment is measured in SWU; deconversion is a later UF6-to-usable-form step, not enrichment.
3. `fabrication_and_qualification`: fuel form (oxide, TRISO, metallic, etc.), fabricator and facility/license, qualification/acceptance evidence, first-core quantity, reload quantity, and actual delivery. A government selection, award, allocation, or enrichment contract is not qualified fuel or a reload supply.
4. `transport_and_core_readiness`: package/transport authorization, delivery receipt, loading authorization, and first criticality/operations—separate events.

DOE’s **September 2024** Liftoff report is a directional 300-GW mixed-technology scenario, not a 400-GW forecast or present inventory. It gives ranges for annual mining/milling, conversion, enrichment and fabrication, and notes that advanced fuel needs first-core **and** reload capability. Its comparison values and assumptions are vintage-specific; the archive identifies it as September 2024 despite the current URL’s 2025-07 upload path. These are scenario benchmarks whose result depends on technology mix, not a causal conversion to 400 GW. [DOE Liftoff report](https://www.energy.gov/sites/default/files/2025-07/LIFTOFF_DOE_Advanced-Nuclear-Update.pdf#page=56)

## Constraints and government levers

| Constraint / measurable field | Current evidence | Government lever—and why it is insufficient alone |
|---|---|---|
| Existing-fleet uranium, enrichment and stock | In 2025, 23% of purchased SWU was U.S.-origin and 77% foreign, including 26% Russia. The public annual report’s contracted-delivery and unfilled-requirement text uses different start years, so this brief does not compare or divide them. | The Russian LEU import ban runs through 2040, but a ban can expose a gap before replacement output is commissioned. [DOE LEU page](https://www.energy.gov/ne/domestic-low-enriched-uranium-supply-chain) |
| Domestic LEU enrichment | DOE gave six vendors proposal-preparation awards and finalized a $900m Orano task order for LEU expansion over ten years; other future work is pending appropriations. | Procurement/award amount is neither commissioned SWU nor delivered LEU. Track awarded dollars, milestone, capacity, COD and deliveries independently. [DOE LEU page](https://www.energy.gov/ne/domestic-low-enriched-uranium-supply-chain) |
| HALEU enrichment | The DOE program describes a 5–19.75% assay band and awarded $900m task orders to American Centrifuge Operating and General Matter. | The awards are milestone-based capacity-development commitments; they do not specify a public amount of qualified product for any plant. [DOE HALEU enrichment](https://www.energy.gov/ne/haleu-enrichment-services) |
| HALEU allocation / DOE material | DOE lists conditional selections in three rounds and says allocations continue; its program says it will make limited initial material from DOE assets and pursue purchase agreements. | Conditional selection/allocation is not a signed delivery, quantity, deconverted product, fabrication qualification, or operating core. [DOE allocation](https://www.energy.gov/ne/us-department-energy-haleu-allocation-process), [DOE availability program](https://www.energy.gov/ne/haleu-availability-program) |
| Deconversion, transport, benchmarking and fabrication | DOE lists program activities for deconversion, transport and criticality benchmarking, alongside enrichment. The DPA consortium spans milling through reprocessing. | Activities/consortium membership identify missing links, not available capacity. The consortium’s 2033 goals and 60-day sprints are coordination, not binding supply/output commitments. [DOE HALEU program](https://www.energy.gov/ne/haleu-availability-program), [DOE DPA consortium](https://www.energy.gov/ne/articles/department-energys-defense-production-act-consortium-unveils-new-initiative-grow) |

The production constraint is thus a chain: ore/UF6/LEU or HALEU/enrichment output/deconversion/fabrication/qualification/transport/reload. Counting its links separately prevents the plausible but unsupported conclusion that a $ value, allocated material, or a facility announcement produces plant MW.

## Coverage and next evidence

- EIA’s annual survey provides historical fleet flows and commercial ownership stocks, not plant-level inventories, advanced-fuel quantities, fuel prices by project, or qualification status. Its 2025 results do not establish 2026–50 supply.
- DOE programs identify policy instruments and some selections, but not delivered tonnes, plant-specific allocations, completed facilities, qualified assemblies, or a firm schedule to commercial output. Report dollars and resulting physical output in different fields.
- The Liftoff report’s capacity ranges are September-2024, scenario- and mix-dependent; do not scale them mechanically from 300 to 400 GW or infer a project’s fuel need.
- NRC’s initial-renewal, SLR-status and Palisades facility pages were inaccessible (403) on 2026-12-01. Treat this as a source-access gap, not as no renewal/restart activity. Obtain unit-level NRC docket PDFs/ADAMS records plus EIA-860M/EIA-923 observations before any 2050 survival or restart total.
- No evidence set here supports summing announced advanced-reactor capacity, fuel awards, renewals, restarts and uprates into one delivered-GW series.

## Source log

The machine-readable log records the seven readable federal sources and three blocked NRC pages, with no claim derived from the blocked pages. It intentionally omits company releases and secondary commentary. New substantive pages opened: 10; token usage: unknown/not measured.
