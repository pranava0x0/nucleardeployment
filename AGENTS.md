# Rules for changing this site

The site answers one question: how much of the promised new U.S. nuclear power is real, and when is it due? Leave out anything that does not help answer it.

## Records

- Edit `data/*.json`, then run `npm test`. Never type a total, count or "as of" date into a page. `src/model.mjs` works them out.
- Open the source before you cite it, and link the page itself. Prefer a regulator or official filing, then the government, then the company, then the press. A new publisher goes in `data/reporters.json`, or it is labeled as press.
- Say what the source supports and no more. A company's statement proves what it promised, not that it happened.
- A field with no source stays empty. Unknown is not zero.
- When `latest` changes on a project, point `latestSource` at the page that says it.
- Save the source text with `npm run cache -- --url <address>`. A 403, 429 or timeout means the page is blocked, not gone. A 404 or 410 means it is gone. Never save a login or warning page as evidence.
- Keep cash, equity, grants, loan ceilings, closed loans and conditional commitments apart, with their conditions. Add a new cash figure beside the old one.
- A revised EIA report is a new record, not an overwrite.

## Rungs

- A megawatt sits on one rung in `data/capacity.json`, the strongest its evidence supports: `running`, `building`, `restarting`, `permitted`, `review`, `signed`, `said`.
- `signed` needs a signed, funded agreement for a named plant. A framework, option, letter of intent or goal is `said`, whatever the headline calls it.
- `building` needs an NRC construction permit or a DOE authorization, and documented work on site.
- Groundbreaking alone does not prove nuclear construction.
- Count steady output, not a storage peak. Natrium is 345 MW, not 500.
- Going critical is not making power. Test reactors count as zero.
- A construction permit, an operating license, a DOE authorization, an environmental review and a site permit are five different things. Name the right one.
- Count overlapping claims once. When a project inside a larger goal gets its own record, take it off the goal.
- Uprates add only the extra output. License renewals add nothing. Megawatts of heat are never turned into megawatts of electricity.

## Dates

- Add a new target to the end of a project's list in `data/dates.json`. Never overwrite or delete an old one.
- `from` and `to` are the window as decimal years. "2030" is 2030 to 2031. "Early 2030s" is 2030 to 2034, which means up to the end of 2033.
- A regulator's deadline is not a target. Put it in the note.

## Pages

- Read the whole page at phone width before you call a change done, then at desktop width.
- More proof means more ink. Orange means a date slipped, and nothing else.
- Write plain sentences. No small labels above headings, no slogans, no em dashes.
- Every page must work without JavaScript. Add no package unless there is no plain way to do the job.

## Repository

- Work on a branch and open a pull request. A push to `main` publishes the site.
- Keep plans, logs and session notes out of the repository. Three documents are enough: this one, `README.md` and `CLAUDE.md`, which only points here.
