# Refreshing Deployment Core

The public tracker is curated from local records. No command automatically turns
news into verified project status. The latest pass is documented in
[docs/refresh-2026-12-01.md](docs/refresh-2026-12-01.md).

## Sources of truth

`app/data.ts`, `app/financing-data.ts`, `app/bd-data.ts`, `app/fission-data.ts`
and `app/deployment-data.ts` feed the site. Fleet/family evidence is in the JSON
packets imported by `app/fission-data.ts`.
`scripts/lib/records.mjs` is the common source walker. New collections must be
registered there. Existing count/format helpers own all public totals.

## Procedure

1. State scope: incremental review since a date, a particular layer, or full audit.
   Start with `npm run data:validate` and `npm run data:audit`. Check the dated prior
   refresh, research index and relevant open gaps before searching.
2. `npm run data:news` checks derived newsroom pages. Review changed pages and
   primary regulator/company sources outside that list. It is a partial detector,
   not a complete watchlist; unchanged HTML does not prove no news.
3. Open the exact source. Prefer regulator/agency/filing, then operator or
   counterparty disclosure, then clearly labeled press. Copy the actual URL.
4. Cache it with `npm run data:cache -- --url <URL>`. Read the stored content.
   A wall, status 200, or matching keyword is not claim verification. For browser
   captures, store readable evidence and metadata naming the capture method and
   scope; never invent an HTTP status. Short excerpt packets can be flagged by the
   cache's 800-character wall heuristic: capture sufficient relevant source text,
   or record the gap honestly, rather than padding it or disabling the detector.
5. Add the source to `data/research/source-registry.json`, and log content support
   in `link-check-history.jsonl`. Allowed liveness classes: live, blocked, dead.
   Keep browser-read support distinct from the scripted access outcome in notes.
6. Edit canonical records and inspect every affected public count. Preserve dated
   cash and target history, financial conditions, units and entity grain. Add a
   new category only if the event cannot be represented honestly by an existing one.
7. Update source/event dates only where evidence changed. `dataAsOf` is the newest
   underlying source/event update; `reviewedAsOf` remains the last broad audit.
   A new source does not make the EIA observation year current.
8. Run `npm test`, `npm run test:pages`, `npm run lint`, `npm run data:check`.
   Inspect affected pages in Chrome, verify sources/counts, record gaps and commit
   the records with generated output and evidence. Re-run generators and compare
   bytes if changing generation logic.

## Commands worth knowing

| Command | Purpose |
| --- | --- |
| `data:press` | Sources still using press; an upgrade queue, not invalid records |
| `data:links` | Slow liveness sweep, not a factual audit |
| `data:claims` | Mechanical term-match triage; unconfirmed does not mean wrong |
| `data:tracker` | Regenerate the public tracker and matching local preview |
| `data:llms`, `data:seo` | Regenerate public metadata/feed; never hand-edit output |
| `data:check` | Audit, source labels, generated-file checks and public prose |

Run via `npm run <command>`. `npm test` already builds; no redundant pre-build.
Reuse installed dependencies. Check `security.md` before any dependency install.

## Audit and accounting rules

- A company capacity claim occupies one strongest supported band. Overlapping
  national/sample, binding/framework and financial frames are never summed.
- Test reactors and thermal experiments contribute zero commercial electrical MW.
  Environmental review, permission and physical work remain separate events.
- The 139-claim worklist and IDs are immutable. A changed approved object requires
  re-reading its evidence and updating that disposition's rationale, final identity,
  record fingerprint and source-specific exact excerpts. Do not bulk reapprove.
- `data:audit` also binds EIA values to archived CSV series, year, frame, units and
  conversion. Report quotes preserve page markers. Re-capture a revised report as
  its own edition; do not silently replace historical numbers.
- Preserve unknown and blocked states. HTTP 403/429 and timeouts are access gaps;
  404/410 are dead URLs. Never import a source's login or access-warning page.

## Current access and workflow gaps

The November 30 newsroom run checked 20 roots: 8 unchanged, 3 changed, 6 blocked,
3 dead derived roots. It missed NANO's new release, found separately on X. NextEra's
root resolves to an old article. See the refresh manifest for exact limits and the
source-monitor feature plan; do not present the canary as a complete refresh.

Historical blocked/PDF sources and the unavailable original 2025 Lazard URL remain
in the November 21 manifest. Use GovInfo or an actual NRC/Federal Register document
when the main site blocks access. Avoid repeatedly probing a known wall.

Local browser check: `npm run dev -- --port 4317`; use the printed URL and assert
18 `.race-row` elements before screenshots. Check the actual count from data when
the roster changes. Existing untracked dump scripts belong to the user.
