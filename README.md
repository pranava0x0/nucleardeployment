# Deployment Core

How much of the promised new U.S. nuclear power is real, and when is it due?

The site draws every claimed megawatt to one scale and sorts it by proof, from finished plants down to press-release promises. It also keeps every target date, so you can see how far each one has moved.

Live site: <https://pranava0x0.github.io/nucleardeployment/>

## Run it

You need Node 22 or newer. There is nothing to install.

```bash
npm start      # build, then serve at http://localhost:5610/nucleardeployment/
npm test       # build, then check the records and every link
npm run cache  # save a text copy of each source the records cite
```

A push to `main` runs the tests and publishes `out/` to GitHub Pages.

## Where things are

| Path | What it holds |
| --- | --- |
| `data/*.json` | The records. Every number on the site comes from here. |
| `data/library/` | Costs, financing, wider buyers, reactor families and unused reading. Downloadable, not shown on a page. |
| `data/sources/`, `data/research/` | Saved text of cited pages, and the research packets behind the library |
| `src/model.mjs` | Loads the records and works out every total |
| `src/pages.mjs`, `src/style.css` | The pages |
| `build.mjs` | Writes the site, feed, sitemap, downloads and `llms.txt` to `out/` |

Changing a record? Read [AGENTS.md](AGENTS.md) first.

The Archivo typeface is used under the SIL Open Font License, in `src/fonts/OFL.txt`.
