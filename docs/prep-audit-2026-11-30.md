# Prep-file audit — November 30, 2026

Most of the old prep text was unnecessary **as mandatory startup context**. The
reason is duplication, stale instructions and unrelated scope, not simply age.
The evidence safeguards remain necessary: this repository's own issue history
shows repeated errors around permits, criticality, capacity, financing and sources.

## Options considered

| Approach | Benefit | Cost | Decision |
| --- | --- | --- | --- |
| Keep all files, add an index | Lowest migration effort | Still loads contradictory and unrelated instructions | Reject |
| Remove all prep and rely on code | Very low startup context | Loses non-obvious evidence/accounting rules and dual-build requirements | Reject |
| Short project brief + work guide + presentation contract + refresh playbook | Retains load-bearing rules, makes reads task-specific | Requires periodically pruning these four files | Implemented |

## Before and after

| File | Previous lines | Current lines | What remains |
| --- | ---: | ---: | --- |
| CLAUDE.md | 672 | 51 | Product intent, editorial invariants, actual architecture |
| AGENTS.md | 361 | 67 | Current file map, workflow, release gates and bounded research |
| DESIGN.md | 582 | 58 | Current presentation/accessibility contract; redesign may replace identity |
| REFRESH.md | 239 | 85 | Source/capture/audit procedure and known pipeline limits |
| Total | 1,854 | 261 | About 86% less default guidance |

The backlog now describes current priorities. Uncompleted old entries were extracted
into `docs/backlog-deferred-2026-11-30.md`; they are preserved, not silently discarded.
The initial three files alone fell from 1,615 to 176 lines, about 89%.

## Specific corrections

- Removed generic Python/database/LLM API teachings and anecdotes from unrelated
  projects. They did not describe this static React/TypeScript tracker.
- Removed repeated blanket approval requests. Routine work already authorized by
  the user should proceed; material unanswered scope choices still need discussion.
- Replaced an outdated MVP file map with the four canonical data layers, audit
  scripts, components, generated output and two build paths actually present.
- Reconciled visual instructions that simultaneously said no stat strip, described
  a stat strip, retained a six-row disclosure, and later required all rows visible.
  The current behavior is recorded once; new directions are explicitly proposals.
- Removed the requirement to run a build separately before `npm test`, since the
  test command already builds. Kept Next export/type/path checks because vinext
  alone does not cover them.
- Removed references requiring an unavailable generic data-refresh skill. The
  repository playbook is now sufficient on its own.
- Reclassified old research/plans as historical. They can inform a new design but
  should not silently dictate layout or product scope.
- The backlog and security narrative said deployment Actions were still on moving
  tags, but the actual workflow uses full SHAs. The old report is dated historical
  evidence, and that task is not carried as an active finding.
- Kept source excerpts, date precision, count definitions, audit fingerprints,
  capacity/finance separation, dependency review and browser verification. These
  constrain truthful output and have executable checks; they are not stylistic lore.

## Other files

`issues.md` stays as a historical defect record; read the relevant entry when needed.
`security.md` stays a dated advisory log, with an explicit freshness warning. It was
not refreshed merely to edit data/docs, and no dependencies were installed. Its
August counts and posture are not a November security assessment.

The research foundation and old implementation plans remain available with a
historical-status note. The new redesign plan supersedes their product/layout
recommendations for future planning, not their source evidence or audit history.
There is no copied archive of the entire removed instruction corpus: Git already
preserves it at baseline `e30327005744a8f11ec6ae04d0d4d348a49e2757`.

## Maintenance rule

A new prep instruction must prevent a real project-specific failure, identify its
scope, and fit in an existing section. Prefer an executable validation or a dated
issue over another universal paragraph. Review the short files when architecture,
publication, source model or selected product direction actually changes.
