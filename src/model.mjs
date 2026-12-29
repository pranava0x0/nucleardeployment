// Loads the records in data/ and derives every number the site shows.
// Nothing on a page is typed in by hand if it can be counted from here.
import { readFileSync } from "node:fs";

const read = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), "utf8"));

export const capacity = read("capacity");
export const projects = read("projects");
export const companies = read("companies");
export const dates = read("dates");
export const deals = read("deals");
export const events = read("events");
export const money = read("money");
export const federal = read("federal");
export const fleet = read("fleet");
export const reporters = read("reporters");

/** Strongest evidence first. A megawatt sits on exactly one rung. */
export const rungs = [
  { id: "running", name: "Finished", line: "New reactors sending power to the grid since 2023." },
  { id: "building", name: "Being built", line: "A crew is on site, with an NRC permit or a Department of Energy authorization." },
  { id: "restarting", name: "Being restarted", line: "Closed plants being repaired to run again. None is back on the grid yet." },
  { id: "permitted", name: "Permitted, not started", line: "The NRC has said yes to construction. Nobody has documented reactor work yet." },
  { id: "review", name: "Asking permission", line: "At least part of an application is in front of the NRC." },
  { id: "signed", name: "Signed", line: "A signed, funded agreement for a named plant, with no application filed." },
  { id: "said", name: "Only said", line: "Memorandums, letters of intent, options and goals. None is a firm order for a plant." },
];
export const rungOf = (id) => rungs.find((rung) => rung.id === id);

export const statusNames = {
  ...Object.fromEntries(rungs.map((rung) => [rung.id, rung.name])),
  critical: "Has gone critical",
  "not-critical": "Not yet critical",
  cancelled: "Cancelled",
};

const sum = (rows) => rows.reduce((total, row) => total + row.mwe, 0);
export const onRung = (id) => capacity.filter((claim) => claim.rung === id).sort((a, b) => b.mwe - a.mwe || a.name.localeCompare(b.name));
export const rungMW = (id) => sum(onRung(id));

export const project = (slug) => projects.find((item) => item.slug === slug);
export const company = (slug) => companies.find((item) => item.slug === slug);

/* ---- who is speaking ---- */
const voices = {
  Verified: "Regulator or official filing",
  "Government-reported": "Government",
  "Institution-reported": "Institution",
  "Company-reported": "Company statement",
  "Press-reported": "Press",
};
export const voiceList = Object.values(voices);
export function voice(url) {
  const host = new URL(url).host.replace(/^www\./, "");
  const tier = reporters.find((entry) => entry.hosts.includes(host));
  return voices[tier?.verification ?? "Press-reported"];
}

/* ---- totals ---- */
const promisedRungs = rungs.filter((rung) => rung.id !== "running").map((rung) => rung.id);
export const totals = {
  promised: sum(capacity.filter((claim) => promisedRungs.includes(claim.rung))),
  underWay: rungMW("building") + rungMW("restarting"),
  said: rungMW("said"),
};
const stat = (metric) => fleet.statistics.filter((row) => row.metric === metric).sort((a, b) => b.observation_date.localeCompare(a.observation_date))[0];
export const fleetNow = {
  units: stat("operable_reactor_units"),
  capacity: fleet.statistics.filter((row) => /capacity/.test(row.metric) && /summer/i.test(row.metric + row.frame + row.denominator_definition)).sort((a, b) => b.observation_date.localeCompare(a.observation_date))[0],
};

/* ---- dates ---- */
export const middle = (target) => (target.from + target.to) / 2;
export const dateRows = dates.map((row) => {
  const first = row.targets[0];
  const last = row.targets.at(-1);
  const now = row.actual ? row.actual.year : middle(last);
  const comparable = row.actual || row.targets.length > 1;
  // A second date inside the first window narrows the promise; it does not move it.
  const narrowed = !row.actual && last.from >= first.from && last.to <= first.to;
  // When the new date is for an earlier step, only the gap between the two windows is certain.
  const slip = comparable && !row.ended ? (narrowed ? 0 : row.atLeast ? last.from - first.to : now - middle(first)) : null;
  return { ...row, project: project(row.project), first, last, now, slip };
});
export function span(years) {
  const months = Math.round(Math.abs(years) * 12);
  if (months < 1) return "no change";
  if (months < 12) return `${months} month${months === 1 ? "" : "s"}`;
  if (months < 15) return "1 year";
  const half = Math.round(Math.abs(years) * 2) / 2;
  return `${Math.floor(half)}${half % 1 ? "½" : ""} years`;
}
export const slipWords = (row) =>
  row.ended ? row.ended.text
  : !row.actual && row.last.to < nowYear - 0.05 ? "Date passed, no start reported"
  : row.slip === null ? "Only one date so far"
  : Math.abs(row.slip) < 1 / 12 ? "Has not moved"
  : `${row.atLeast ? "At least " : ""}${span(row.slip)} ${row.slip > 0 ? "later" : "earlier"}`;
export const moved = {
  compared: dateRows.filter((row) => row.slip !== null).length,
  later: dateRows.filter((row) => row.slip !== null && row.slip >= 1 / 12).length,
  earlier: dateRows.filter((row) => row.slip !== null && row.slip <= -1 / 12).length,
  same: dateRows.filter((row) => row.slip !== null && Math.abs(row.slip) < 1 / 12).length,
  ended: dateRows.filter((row) => row.ended).length,
};

/* ---- deals ---- */
export const dealKinds = [
  { id: "existing", name: "Plants already running" },
  { id: "added", name: "Restarts and added output" },
  { id: "funded", name: "New reactors, early work funded" },
  { id: "words", name: "Only said" },
];
const dealKind = (deal) => (deal.kind === "restart" || deal.kind === "uprate" ? "added" : deal.kind);
export const dealRows = deals.map((deal) => ({ ...deal, group: dealKind(deal) }));
export const buyers = (sector) =>
  [...new Set(dealRows.filter((deal) => deal.sector === sector).map((deal) => deal.buyer))]
    .map((name) => {
      const own = dealRows.filter((deal) => deal.buyer === name && deal.sector === sector);
      const by = Object.fromEntries(dealKinds.map(({ id }) => [id, sum(own.filter((deal) => deal.group === id))]));
      return { name, deals: own, by, total: sum(own), firm: by.existing + by.added + by.funded };
    })
    .sort((a, b) => b.firm - a.firm || b.total - a.total);
export const techTotals = Object.fromEntries(dealKinds.map(({ id }) => [id, sum(dealRows.filter((deal) => deal.sector === "tech" && deal.group === id))]));

/* ---- freshness: the newest dated record, never a typed date ---- */
export const newest = [...events.map((event) => event.date), ...capacity.map((claim) => claim.date), ...projects.map((item) => item.latestDate)]
  .filter((date) => date?.length === 10)
  .sort()
  .at(-1);
export const nowYear = (() => { const [y, mo, d] = newest.split("-").map(Number); return y + (mo - 1) / 12 + d / 365; })();
const urls = new Set();
(function walk(value) {
  if (Array.isArray(value)) value.forEach(walk);
  else if (value && typeof value === "object") for (const [key, inner] of Object.entries(value)) (key === "source" || key === "url") && typeof inner === "string" ? urls.add(inner) : walk(inner);
})([capacity, projects, companies, dates, deals, events, money, federal]);
export const sourceUrls = [...urls].sort();

/* ---- the drawing: a squarified treemap for each rung ---- */
function squarify(items, x, y, w, h) {
  const total = items.reduce((t, item) => t + item.value, 0);
  const scaled = items.map((item) => ({ ...item, area: (item.value / total) * w * h }));
  const out = [];
  let box = { x, y, w, h };
  let row = [];
  const worst = (cells, side) => {
    const area = cells.reduce((t, cell) => t + cell.area, 0);
    const depth = area / side;
    return Math.max(...cells.map((cell) => Math.max((cell.area / depth) / depth, depth / (cell.area / depth))));
  };
  const place = (cells) => {
    const area = cells.reduce((t, cell) => t + cell.area, 0);
    const wide = box.w >= box.h;
    const side = wide ? box.h : box.w;
    const depth = area / side;
    let at = 0;
    for (const cell of cells) {
      const length = cell.area / depth;
      out.push(wide ? { ...cell, x: box.x, y: box.y + at, w: depth, h: length } : { ...cell, x: box.x + at, y: box.y, w: length, h: depth });
      at += length;
    }
    box = wide ? { x: box.x + depth, y: box.y, w: box.w - depth, h: box.h } : { x: box.x, y: box.y + depth, w: box.w, h: box.h - depth };
  };
  for (const item of scaled) {
    const side = Math.min(box.w, box.h);
    if (row.length && worst([...row, item], side) > worst(row, side)) { place(row); row = [item]; }
    else row.push(item);
  }
  if (row.length) place(row);
  return out;
}

/**
 * `scale` is area per megawatt, in units of the drawing's full width squared,
 * and is the same for every rung, so any two blocks on the page compare by eye.
 */
export function drawRung(id, scale, shape = 2.4) {
  const claims = onRung(id).filter((claim) => claim.mwe > 0);
  const area = sum(claims) * scale;
  const width = Math.min(1, Math.sqrt(area * shape));
  const height = area / width;
  return { width, height, tiles: squarify(claims.map((claim) => ({ claim, value: claim.mwe })), 0, 0, width, height) };
}
