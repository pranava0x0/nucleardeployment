# Deferred backlog inventory

Open entries preserved from the pre-redesign backlog. These are historical
requests, not assumed current bugs or approved priorities. Recheck before work;
some are already implemented (for example deployment-action SHA pinning).
The active priorities live in [backlog.md](../backlog.md).

### BD layer follow-ups

- Derive `audit-prose.mjs`'s path list from the SEO route list instead of a
  second hardcoded array, so a new page cannot ship unlinted (TEST-005's
  durable fix). Medium.

### BD layer follow-ups

- Browser-read the two bot-walled BD sources (Standard Nuclear 8-K on sec.gov,
  Radiant's factory blog) and record the reads (DATA-027). Medium.

### BD layer follow-ups

- Texas fund award caps ($12.5M development / $120M construction) and the
  unfunded completion bonus are reported by law-firm summaries but absent from
  the cited ANS piece; source them from TANEO's own program documents and add
  the caps back to the record. Medium.

### BD layer follow-ups

- The IEEE Spectrum remote-economics figures (village diesel ¢/kWh, eVinci
  first-unit estimate, the Bruce Power mine study) need a fetchable source
  before the remote sector plan can carry numbers again; candidates: the NEI
  report underlying the band, an Alaska Energy Authority rate report, or the
  CEEPR paper's own tables. Medium.

### BD layer follow-ups

- Utah's state nuclear program (Operation Gigawatt) has no row; add it with
  primary sourcing beside NYPA and Texas. Low.

### BD layer follow-ups

- Anthropic's grid-cost pledge needs a dated primary source before a frontier-
  lab row ships for it. Low.

### BD layer follow-ups

- The oil-sands study's reported conclusion (SMRs not viable for SAGD under
  current market conditions) is only carried by a partisan blog; add the
  conclusion if Cenovus's own report or trade press publishes it. Low.

### BD layer follow-ups

- Cross-link each BD buyer position to the company dossier of the vendor it
  names (Oklo, X-energy, Kairos, and the rest), mirroring the financing
  layer's dossier links. Low.

### BD layer follow-ups

- Browser-read the Guam source (postguam.com, blocked at HTTP 429) and record
  the read (DATA-030). Medium.

### BD layer follow-ups

- Revisit Guam if DOD gives the territory's government an official
  notification; the current position is a lawmaker/CDLO exchange, not a
  program. Revisit Diego Garcia and Kwajalein Atoll only if a live
  program, contract, or solicitation names either site; both were checked
  this pass and found to rest on a killed 2012 DARPA concept and a 2018
  Army report, not a current opportunity. Low.

### BD layer follow-ups

- Puerto Rico's C.P. 1092 passed the House 2026-06-15 and moved to the
  Senate; add the Senate outcome (passed, amended, or died in committee)
  once known. Low.

### BD layer follow-ups

- Verify CNMI Senate Joint Resolution 24-05 (advanced nuclear tech on
  Saipan/Tinian/Rota, tied to Project Janus) against a directly-read primary
  or press source, not a search-engine summary — every candidate source
  (nminewsservice.com, cnmileg.net) 403'd on two separate direct-fetch
  attempts. Ship as a Guam-style "Stated interest" position once read.
  Medium.

### BD layer follow-ups

- Lithuania's Altra-SGE-GE Vernova Hitachi BWRX-300 MOU shipped with
  `date: null` because no directly-fetched source stated the signing date
  (only the neimagazine.com publish date, 2026-03-04, is confirmed); nucnet.org
  and altra.lt both 403'd. Pin the exact date once one of those sources is
  reachable. Low.

### BD layer follow-ups

- Browser-read the two bot-walled sources behind SK Innovation's TerraPower
  term sheet (UPI, mbiz.heraldcorp.com both 403'd) to corroborate the
  WNN-sourced record already shipped. Low.

### BD layer follow-ups (continued)

- Add a test that greps BD position labels for "funded study" (and similar
  category words already named in a tier's own `meaning` text) and asserts
  they carry that tier, catching the class of mis-tier REVIEW-006 fixed
  once rather than relying on a future reviewer to spot each instance. Low.

### UI follow-ups

- The BD and financing pages now use nested `.acc-sub` accordions and a
  jump-to sub-nav (see UI-007 in issues.md); the deployments, federal-action,
  capital, and updates pages were not audited this pass for the same
  scroll-length problem. Check their rendered length and apply the same
  pattern if any has grown long enough to warrant it. Medium.

### Financing layer follow-ups

- Re-add Holtec's advanced-to-date loan figure once the S-1 is browser-read and recorded (`DATA-026` in issues.md). Medium.

### Financing layer follow-ups

- ARC Act is tracked as a proposal; when the bill moves (committee, floor, enactment) the mechanisms row and any new program it creates need updating. A freshness canary on congress.gov bill status would make that loud. Low.

### Financing layer follow-ups

- The cost ladder ages fast: Lazard publishes annually, INL revises estimates, and the first Darlington/Kemmerer actuals will outrank every estimate on the page. Refresh the benchmarks when any of those land; `REFRESH.md` names the collections. Medium.

### Financing layer follow-ups

- Microreactor lane could carry the INL literature-review's cross-design ranges (captured but uncited beyond context) if a reader asks for design-level granularity. Low.

### From the 2026-08-06 UAT (measured, not guessed)

- [ ] **Low. Mobile primary nav has no scroll affordance.** At 375px the nav strip scrolls horizontally (contained, no page-level overflow) but gives no visual cue that Federal Action/Capital/Financing/BD/Methodology are one swipe past what's visible. A subtle edge fade or arrow would signal there's more. Found in the same 2026-08-23 UX review.

### From the 2026-08-06 UAT (measured, not guessed)

- [ ] **Low. Consolidate the split mobile/coarse-pointer media-query blocks.** `@media (max-width: 639px)` and `@media (pointer: coarse)` each appear twice in `app/globals.css`, hundreds of lines apart, because BD-specific rules were appended at file-end instead of merged into the existing blocks. Not currently causing a bug, but invites a future contradictory rule landing in the wrong copy. Found in a 2026-08-23 architecture review.

### From the 2026-08-06 UAT (measured, not guessed)

- [ ] Upgrade the remaining trade-press citations (152 sourced records after the November 22 provenance review) to primary sources. Run `npm run data:press` for the queue. Eleven were upgraded on 2026-08-05; the rest need a company newsroom, regulator, or national-lab original located and read. Ten cite low-quality aggregators (tipranks, stocktitan, gurufocus, premieralts, techfundingnews, theaiworld, interestingengineering, manilatimes) and should go first. Priority: medium.

### From the 2026-08-06 UAT (measured, not guessed)

- [ ] Watch uncompressed page weight. The homepage is 456 KB raw against a 250 KB target, though only 122 KB gzipped. The 185 KB React framework chunk dominates and predates this work; revisit if the raw figure gates anything. Priority: low.

### From the 2026-08-06 UAT (measured, not guessed)

- [ ] Re-check Radiant's unit rating. The spec's synthesis table says 1.2 MWe and the microreactor fact pack says about 1 MWe; the site ships 1 because the pack is the research base. Priority: low.

### From the 2026-08-06 UAT (measured, not guessed)

- [ ] Revisit whether the board needs its own `/race` route once the roster passes about 25 entrants. It sits on `/` today, per the spec's one-surface preference. Priority: low.

### Data foundation

- [ ] Move the canonical dataset from `app/data.ts` into validated normalized records with entities for projects, designs, programs, milestones, commitments, licenses, funding, facilities, and sources.

### Data foundation

- [ ] Add `captured_at`, `last_verified_at`, supersession, conflicting-date, and independent-verification fields.

### Data foundation

- [ ] Build an idempotent source-to-public-data generator and run it twice in tests.

### Data foundation

- [ ] Add historical snapshots so stage changes can be audited over time.

### Research expansion

- [ ] Build the complete U.S. project census with NRC, DOE, utility, DoD, and national-lab sources.

### Research expansion

- [ ] Build the global comparison from regulator/IAEA/country primary sources before publishing global counts.

### Research expansion

- [ ] Add the full DOE program inventory, EO deliverable deadlines, congressional authorities, awards, and appropriation status.

### Research expansion

- [ ] Add fuel-cycle and manufacturing facilities with project dependency links.

### Research expansion

- [ ] Add company financing records, binding status, close dates, conditions, and valuation provenance.

### Product

- [ ] Add a true geographic layer only after complete coordinates and accessible list parity exist.

### Product

- [ ] Add shareable URL filters and project comparison.

### Product

- [ ] Add CSV downloads and a public API after the normalized schema stabilizes.

### Product

- [ ] Add change log, source-monitoring queue, and editorial review screen.

### Product

- [ ] Add a 90-day / 18-month change view backed by historical snapshots.

### Quality

- [ ] **Medium.** Triage the 11 high `npm audit` findings in the build chain (`postcss`, `sharp`, `undici`, `miniflare`, `wrangler`, `js-yaml`, `brace-expansion`, `fast-uri`, `react-server-dom-webpack`). All are pre-existing and none reach the static export, but the count grew from 0 on 2026-07-17 without any dependency change. The `--force` path wants `@cloudflare/vite-plugin@1.50.0`, outside the stated range. See `security.md`.

### Quality

- [ ] Pin the five `deploy-pages.yml` actions to full commit SHAs. They still use moving `@v4` / `@v5` tags in a workflow holding `pages: write` and `id-token: write`.

### Quality

- [ ] Upgrade the `deploy-pages.yml` actions off the deprecated Node 20 runtime. Every run currently emits a forced-to-Node-24 warning.

### Quality

- [ ] Add browser UAT at 375×812, 768×1024, and 1280×800 when browser testing is requested or available.

### Quality

- [ ] Add link-liveness checks that classify dead versus blocked sources without treating HTTP 200 as fact verification.

### November 2026 full refresh

- [ ] Add General Atomics to the roster only after a primary source establishes its named commercial design and electrical rating; Army Janus selection alone is not that specification.

### November 2026 full refresh

- [ ] Resolve the 2025 Lazard original-URL 404 without replacing its historical figures with a newer edition. Four Business Wire timeouts and 44 bot-blocked sources remain explicit capture gaps; `data/research/refresh-2026-11-21.json` carries the inventory.
