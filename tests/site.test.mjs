// Guards the two things that matter: the records stay honest, and every link lands.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import * as m from "../src/model.mjs";

const out = fileURLToPath(new URL("../out", import.meta.url));
const pages = (function walk(dir) {
  return readdirSync(dir).flatMap((name) => { const path = join(dir, name); return statSync(path).isDirectory() ? walk(path) : name.endsWith(".html") ? [path] : []; });
})(out);
const read = (path) => readFileSync(join(out, path), "utf8");
const unique = (rows, key) => assert.equal(new Set(rows.map((row) => row[key])).size, rows.length, `duplicate ${key}`);
const isDate = (date) => /^\d{4}(-\d{2}(-\d{2})?)?$/.test(date);

test("every record has a direct https source", () => {
  for (const [name, rows] of Object.entries({ capacity: m.capacity, projects: m.projects, companies: m.companies, deals: m.deals, events: m.events, funding: m.money.funding, cash: m.money.cash, targets: m.money.targets }))
    for (const row of rows) assert.match(row.source ?? "", /^https:\/\/[^\s]+$/, `${name}: ${row.id ?? row.slug ?? row.text ?? row.amount}`);
  for (const row of m.dates) for (const target of row.targets) assert.match(target.source, /^https:\/\//, row.project);
});

test("ids are unique and every reference resolves", () => {
  unique(m.capacity, "id"); unique(m.projects, "slug"); unique(m.companies, "slug"); unique(m.dates, "project"); unique(m.deals, "id");
  for (const row of m.capacity) { assert.ok(m.rungOf(row.rung), row.id); assert.ok(m.company(row.company), row.id); if (row.project) assert.ok(m.project(row.project), row.id); }
  for (const row of m.projects) { assert.ok(m.company(row.company), row.slug); assert.ok(m.statusNames[row.status], row.slug); }
  for (const row of m.events) { assert.ok(m.company(row.company), row.text); if (row.project) assert.ok(m.project(row.project), row.text); }
  for (const row of m.dates) assert.ok(m.project(row.project), row.project);
  for (const row of m.deals) if (row.capacity) assert.ok(m.capacity.some((claim) => claim.id === row.capacity), row.id);
});

test("no test reactor is counted as power", () => {
  const tests = m.projects.filter((item) => item.track === "test").map((item) => item.slug);
  for (const claim of m.capacity.filter((row) => tests.includes(row.project))) assert.ok(["signed", "said"].includes(claim.rung), `${claim.id} counts a test reactor as built`);
});

test("a project and its power sit on the same rung", () => {
  for (const claim of m.capacity.filter((row) => row.project && row.kind !== "uprate")) {
    const project = m.project(claim.project);
    if (project.track !== "power" || claim.id === "google-kairos") continue; // Hermes 2 stays inside Google's 500 MW.
    assert.equal(claim.rung, project.status, claim.id);
  }
});

test("a deal and the power it points to agree on size", () => {
  for (const deal of m.deals.filter((row) => row.capacity && row.id !== "army-radiant")) assert.equal(deal.mwe, m.capacity.find((claim) => claim.id === deal.capacity).mwe, deal.id);
});

test("Amazon's named projects are taken off its 5 GW goal", () => {
  const size = (id) => m.capacity.find((claim) => claim.id === id).mwe;
  assert.equal(size("amazon-xenergy") + size("cascade") + size("beaver-valley-new") + size("sullivan-county"), 5000);
});

test("dates are well formed, in order and never in the future", () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const row of [...m.events, ...m.capacity]) if (row.date) { assert.ok(isDate(row.date), row.date); assert.ok(row.date <= today, row.date); }
  for (const row of m.dates) {
    const said = row.targets.map((target) => target.said);
    assert.deepEqual(said, [...said].sort(), row.project);
    for (const target of row.targets) assert.ok(target.from <= target.to, row.project);
  }
});

test("the drawing gives every megawatt the same area", () => {
  for (const scale of [7.8e-5, 2.8e-5]) for (const rung of m.rungs) {
    const drawn = m.drawRung(rung.id, scale);
    for (const tile of drawn.tiles) assert.ok(Math.abs((tile.w * tile.h) / tile.claim.mwe / scale - 1) < 1e-6, tile.claim.id);
  }
});

test("the front page states the totals the records add up to", () => {
  const home = read("index.html").replaceAll("\u00a0", " ");
  assert.ok(home.includes(`promised ${Math.round(m.totals.promised / 1000)} GW`));
  for (const claim of m.capacity) assert.ok(home.includes(`id="c-${claim.id}"`), claim.id);
});

test("every internal link and anchor lands", () => {
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href) || href === "#main") continue;
      const [path, hash] = href.split("#");
      const clean = path.split("?")[0].replace(/^\/nucleardeployment\//, "/");
      let file = clean === "" ? page : clean.startsWith("/") ? join(out, clean) : resolve(dirname(page), clean);
      if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
      assert.ok(existsSync(file), `${page.slice(out.length)} -> ${href}`);
      if (hash && file.endsWith(".html")) assert.ok(readFileSync(file, "utf8").includes(`id="${hash}"`), `${page.slice(out.length)} -> ${href}`);
    }
  }
});

test("addresses from the earlier site still land", () => {
  for (const path of ["tracker.html", "deployments/natrium-kemmerer/index.html", "companies/index.html", "updates/index.html", "methodology/index.html", "bd/index.html", "federal-action/index.html"]) assert.match(read(path), /http-equiv="refresh"/, path);
});
