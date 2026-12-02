# Working on Deployment Core

Read [CLAUDE.md](CLAUDE.md) and the files relevant to the request. For presentation
work read [DESIGN.md](DESIGN.md); for data work read [REFRESH.md](REFRESH.md).
[backlog.md](backlog.md) lists current priorities. Read `issues.md` when investigating
a known defect. Historical plans and research are context, not standing commands.
The user's current request takes precedence over old plans.

## File map

| Area | Source |
| --- | --- |
| Projects, companies, race capacity, events, cash, targets | `app/data.ts` |
| Financing and costs | `app/financing-data.ts` |
| Buyers and sector analysis | `app/bd-data.ts` |
| 2050 chart and policy actions | `app/deployment-data.ts`, `scripts/tracker/`, `scripts/build-2050-preview.mjs` |
| Fleet and fission reference | `app/fission-data.ts`, cited `data/research/*.json` |
| Homepage and comparison controls | `app/page.tsx`, `app/components/RaceBoard.tsx`, `RaceFilter.tsx` |
| Shared presentation and routing | `app/globals.css`, `app/components/`, `app/site.ts` |
| Collection traversal / evidence checks | `scripts/lib/records.mjs`, `scripts/lib/claim-audits.mjs`, `scripts/lib/fleet-evidence.mjs` |
| Evidence archives | `data/sources/`, `data/research/`, `docs/research/` |
| Verification | `tests/`, `package.json`, `.github/workflows/` |

## Work loop

1. Inspect Git status; preserve unrelated edits and user files. Search locally
   with `rg` and read relevant slices before researching or changing code.
2. For schema, editorial or visual changes, explain the alternatives and the
   chosen approach before implementation. Proceed within the user's authorized
   task; ask only when a missing decision materially changes scope.
3. Edit the canonical layer first. Derive shared values once. A new enum needs
   a clear meaning and review of every consumer; do not force facts into a nearby
   category to avoid changing the schema.
4. Run the closest meaningful check, then the release gates below. Inspect the
   diff, generated counts, and affected browser flows. Commit at useful boundaries.

## Verification

- `npm test`: builds with vinext and runs rendered-page/data/audit tests.
- `npm run lint`: report errors and distinguish pre-existing warnings.
- `npm run test:pages`: Next static export, type checking and deployment-path tests.
- `npm run data:check`: provenance, source labels, generated metadata and prose.
- Run all four for data/schema or substantial changes. Do not run a separate
  vinext build immediately before `npm test`; it already builds.
- For UI changes, count the expected DOM elements first; exercise the feature in
  Chrome at tablet, mobile and desktop widths. Inspect overflow, focus and source
  links. Reload after rebuilding. Static tests do not replace browser use.
- Run changed generators twice and compare output bytes. Preserve historical audit
  IDs and approval fingerprints; re-review changed claims rather than bypass gates.

## Research and delegation

Use archived evidence before searching again. Open each cited page, distinguish
publisher claims from our assessment, and save useful results plus access gaps.
For deep research, partition by question with at most two research agents at once;
use the user's requested model and explicit source/output limits. Agents write
files and return short summaries. Verify their output and log the run in
`docs/agent-runs.md`; do not pretend an unknown token count was measured.
Use Chrome for interactive or blocked sources. X is a discovery/discussion source;
it does not independently establish reactor status or representative user demand.

## Dependencies and publication

Reuse installed dependencies. Before an install or upgrade, refresh the dated
security log and read the advisory index linked there; verify relevant package
advisories. Never commit secrets, force-push shared history, or modify unrelated
files. Pin GitHub Actions to immutable SHAs. Committing locally is distinct from
pushing to `main`, which publishes the site.
