// Every page of the site, as plain functions from records to HTML.
import * as m from "./model.mjs";

export const siteName = "Deployment Core";
export const origin = "https://pranava0x0.github.io/nucleardeployment/";
const repo = "https://github.com/pranava0x0/nucleardeployment";
// Explicit index.html links let a preview run from hosts with no folder index.
const fileLinks = process.argv.includes("--file-links");

const esc = (text) => String(text ?? "").replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
const n = (value) => value.toLocaleString("en-US");
const mw = (value) => (value === 0 ? "Size not disclosed" : `${n(value)}\u00a0MW`);
const gw = (value) => { const g = value / 1000; return `${g >= 10 ? Math.round(g) : g.toFixed(1).replace(/\.0$/, "")}\u00a0GW`; };
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function day(date) {
  if (!date) return "Undated";
  const [y, mo, d] = date.split("-");
  if (!mo || /T|\D/.test(mo)) return y;
  return d ? `${months[mo - 1]} ${+d}, ${y}` : `${months[mo - 1]} ${y}`;
}
const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const count = (value) => words[value] ?? n(value);
const cap = (text) => text[0].toUpperCase() + text.slice(1);

const link = (root, path, hash = "") => {
  if (path === "") return `${root || "./"}${fileLinks ? "index.html" : ""}${hash}`;
  return `${root}${path}/${fileLinks ? "index.html" : ""}${hash}`;
};
const projectPath = (slug) => `projects/${slug}`;
const companyPath = (slug) => `companies/${slug}`;
const out = (url, label) => `<a class="src" href="${esc(url)}" rel="noopener">${esc(label ?? hostOf(url))}</a>`;
const hostOf = (url) => new URL(url).host.replace(/^www\./, "");
const cite = (url) => `<span class="cite">${m.voice(url)}: ${out(url)}</span>`;

const nav = [["projects", "Projects"], ["dates", "Dates"], ["deals", "Deals"], ["method", "Method"]];

export function shell({ path, title, description, body, root }) {
  const here = path.split("/")[0];
  const full = title === siteName ? `${siteName}: promised and built U.S. nuclear power` : `${title} | ${siteName}`;
  const url = origin + (path ? `${path}/` : "");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f1f4f9">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="${siteName}: what changed" href="${root}feed.xml">
<link rel="preload" href="${root}archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="mark" href="${link(root, "")}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="10" height="10"/><path d="M14 2h8v8h-8zM2 14h8v8H2zM14 14h8v8h-8z"/></svg>${siteName}</a>
  <nav aria-label="Main">${nav.map(([slug, label]) => `<a href="${link(root, slug)}"${here === slug || (slug === "projects" && here === "companies") ? ` aria-current="${path === slug ? "page" : "true"}"` : ""}>${label}</a>`).join("")}</nav>
</header>
<main id="main">
${body}
</main>
<footer>
  <p>Records through ${day(m.newest)}, from ${n(m.sourceUrls.length)} sources. This is a tracked set, not a full national count.</p>
  <p><a href="${link(root, "method", "#data")}">Download the data</a> <a href="${root}feed.xml">RSS</a> <a href="${repo}/issues">Send a correction</a> <a href="${repo}">Built by pranava0x0 on GitHub</a></p>
</footer>
</body>
</html>
`;
}

/* ---- shared pieces ---- */
const chip = (status) => `<span class="chip s-${status}"><i></i>${m.statusNames[status]}</span>`;

const phoneScale = 7.8e-5, wideScale = 2.8e-5;
const phoneRef = 328, wideRef = 688;
const fits = (tile, ref, claim) => {
  const w = tile.w * ref - 14, h = tile.h * ref - 10;
  const longest = Math.max(...claim.name.split(" ").map((word) => word.length)) * 5.9;
  if (w < longest || h < 15) return 0;
  const lines = Math.ceil((claim.name.length * 5.8) / w);
  if (h < lines * 15) return 0;
  if (h < lines * 15 + 16 || w < 52) return 1;
  const prose = Math.ceil((claim.text.length * 7.4) / Math.min(w, 416)) * 20;
  return w > 150 && h > lines * 15 + 30 + prose ? 3 : 2;
};

function drawing(id) {
  const phone = m.drawRung(id, phoneScale);
  const wide = m.drawRung(id, wideScale);
  const pct = (value) => +(value * 100).toFixed(3);
  const tiles = phone.tiles.map((small) => {
    const { claim } = small;
    const big = wide.tiles.find((tile) => tile.claim === claim);
    const box = (tile, frame) => [tile.x / frame.width, tile.y / frame.height, tile.w / frame.width, tile.h / frame.height].map(pct);
    const [a, b, c, d] = box(small, phone), [e, f, g, h] = box(big, wide);
    const tiny = Math.min(small.w, small.h) * phoneRef < 10;
    return `<button class="tile${tiny ? " tiny" : ""}" popovertarget="c-${claim.id}" data-p="${fits(small, phoneRef, claim)}" data-w="${fits(big, wideRef, claim)}" style="--a:${a}%;--b:${b}%;--c:${c}%;--d:${d}%;--e:${e}%;--f:${f}%;--g:${g}%;--h:${h}%" aria-label="${esc(claim.name)}, ${mw(claim.mwe)}"><span><b>${esc(claim.name)}</b><em>${mw(claim.mwe)}</em><small>${esc(claim.text)}</small></span></button>`;
  });
  return `<div class="draw r-${id}" style="--pw:${pct(phone.width)}%;--pr:${(phone.width / phone.height).toFixed(4)};--ww:${pct(wide.width)}%;--wr:${(wide.width / wide.height).toFixed(4)}">${tiles.join("")}</div>`;
}

const claimCard = (claim, root) => {
  const p = claim.project && m.project(claim.project);
  const c = m.company(claim.company);
  return `<div popover id="c-${claim.id}" class="card" role="dialog" aria-labelledby="t-${claim.id}">
<button class="x" popovertarget="c-${claim.id}" popovertargetaction="hide" aria-label="Close" autofocus>×</button>
${chip(claim.rung)}
<h3 id="t-${claim.id}">${esc(claim.name)}</h3>
<p class="big">${mw(claim.mwe)}</p>
<p>${esc(claim.text)}${claim.note ? ` <span class="soft">${esc(claim.note)}</span>` : ""}</p>
${claim.buyer ? `<p class="kv"><b>Buyer</b> ${esc(claim.buyer)}</p>` : ""}
${claim.date ? `<p class="kv"><b>Source dated</b> ${day(claim.date)}</p>` : ""}
<p>${[cite(claim.source), ...claim.more.map((item) => `<span class="cite">${m.voice(item.url)}: ${out(item.url, item.label)}</span>`)].join("")}</p>
<p class="go">${p ? `<a href="${link(root, projectPath(p.slug))}">Everything on ${esc(p.name)}</a>` : ""}<a href="${link(root, companyPath(c.slug))}">Everything from ${esc(c.name)}</a></p>
</div>`;
};

const state = (place) => place.split(", ").at(-1);
const claimLine = (claim) => {
  const p = claim.project && m.project(claim.project);
  const where = claim.kind === "uprate" ? "more from running plants" : p && !["Idaho National Laboratory"].includes(p.place) && claim.rung !== "said" ? state(p.place) : p?.place === "Idaho National Laboratory" && claim.rung === "building" ? "Idaho" : "";
  return `<li><button popovertarget="c-${claim.id}"><b>${esc(claim.name)}</b> <span>${mw(claim.mwe)}${where ? `<i>, ${esc(where)}</i>` : ""}</span></button></li>`;
};

const eventItem = (event, root, { who = true } = {}) => {
  const p = event.project && m.project(event.project);
  const c = m.company(event.company);
  const target = p ? link(root, projectPath(p.slug)) : link(root, companyPath(c.slug));
  return `<li>${event.date ? `<time datetime="${event.date}">${day(event.date)}</time>` : "<span></span>"}<div><p>${esc(event.text)}${event.note ? ` <span class="soft">${esc(event.note)}</span>` : ""}</p><p class="meta">${who ? `<a href="${target}">${esc(p?.name ?? c.name)}</a>` : `<span>${event.kind}</span>`} ${cite(event.source)}</p></div></li>`;
};

/* ---- the date tracks ---- */
const ahead = [2024, 2035], whole = [2016, 2035];
const place = ([y0, y1]) => (year) => +(((Math.min(Math.max(year, y0), y1) - y0) / (y1 - y0)) * 100).toFixed(2);
const nowYear = m.nowYear;
const tone = (row) => (row.ended ? "gone" : row.slip === null ? "one" : row.slip >= 1 / 12 ? "late" : row.slip <= -1 / 12 ? "early" : "held");
function track(row, range) {
  const at = place(range);
  const first = m.middle(row.first);
  const end = row.ended ? row.ended.year : row.now;
  const lo = at(Math.min(first, end)), hi = at(Math.max(first, end));
  const mids = row.targets.slice(1, row.actual || row.ended ? undefined : -1).map((target) => `<i class="mid" style="left:${at(m.middle(target))}%"></i>`).join("");
  const label = `First said ${row.first.target}. ${row.actual ? `Happened ${day(row.actual.date)}` : row.ended ? row.ended.text : `Now ${row.last.target}`}.`;
  return `<div class="track t-${tone(row)}" role="img" aria-label="${esc(label)}"><u style="left:${at(nowYear)}%"></u><s style="left:${lo}%;width:${(hi - lo).toFixed(2)}%"></s>${mids}<i class="first" style="left:${at(first)}%"></i><i class="${row.ended ? "stop" : row.actual ? "done" : "now"}" style="left:${at(end)}%"></i></div>`;
}
const axis = (range) => `<div class="axis" aria-hidden="true">${(range === ahead ? [2024, 2026, 2028, 2030, 2032, 2035] : [2016, 2020, 2025, 2030, 2035]).map((year) => `<span style="left:${place(range)(year)}%">${year}</span>`).join("")}</div>`;
const rangeFor = (row) => (m.middle(row.first) < 2024 || row.now < 2024 || (row.ended && row.ended.year < 2024) ? whole : ahead);
const saidNow = (row) => row.actual ? `happened ${day(row.actual.date)}` : row.ended ? row.ended.text.toLowerCase() : row.targets.length > 1 ? `now ${lower(row.last.target)}` : "no newer date";
const lower = (text) => (/^(\d|April|January|November|August|Q)/.test(text) ? text : text[0].toLowerCase() + text.slice(1));
const history = (row) => `<ol class="hist">${row.targets.map((target) => `<li><b>${esc(target.target)}</b> <span>said ${day(target.said)} by ${esc(target.by)}. ${out(target.source)}</span></li>`).join("")}${row.actual ? `<li><b>${day(row.actual.date)}</b> <span>it happened. ${out(row.actual.source)}</span></li>` : ""}${row.ended ? `<li><b>${row.ended.text}</b> <span>${out(row.ended.source)}</span></li>` : ""}</ol>${row.note ? `<p class="soft">${esc(row.note)}</p>` : ""}`;
const dateRow = (row, root, range, open = true) => `<li class="date"><div class="who"><a href="${link(root, projectPath(row.project.slug))}">${esc(row.project.name)}</a><span>${esc(row.milestone)}</span></div>${track(row, range)}<div class="slip t-${tone(row)}"><b>${m.slipWords(row)}</b><span>First said ${lower(row.first.target)}, ${saidNow(row)}</span></div>${open ? `<details><summary>Every date and its source</summary>${history(row)}</details>` : ""}</li>`;

const powerDates = m.dateRows.filter((row) => row.project.track === "power" && !row.actual && !row.ended).sort((a, b) => a.now - b.now);
const testDates = m.dateRows.filter((row) => row.project.track === "test" && !row.actual && !row.ended).sort((a, b) => a.now - b.now);
const overDates = m.dateRows.filter((row) => row.actual || row.ended).sort((a, b) => (b.slip ?? 0) - (a.slip ?? 0));

/* ---- home ---- */
const split = () => {
  const sum = (ids) => m.capacity.filter((claim) => ids.includes(claim.rung)).reduce((t, claim) => t + claim.mwe, 0);
  const parts = [["work", sum(["building", "restarting"]), "being built or restarted"], ["asked", sum(["permitted", "review", "signed"]), "permitted, applied for or signed"], ["words", sum(["said"]), "only said"]];
  return `<div class="split" role="img" aria-label="${parts.map(([, value, label]) => `${gw(value)} ${label}`).join(", ")}">${parts.map(([id, value]) => `<i class="p-${id}" style="flex:${value}"></i>`).join("")}</div><ul class="key">${parts.map(([id, value, label]) => `<li><i class="p-${id}"></i><b>${gw(value)}</b> ${label}</li>`).join("")}</ul>`;
};
export function home() {
  const root = "";
  const tests = m.projects.filter((item) => item.track === "test" && item.status === "critical");
  const fleetMW = m.fleetNow.capacity.value;
  const goal = m.federal.goal.gw * 1000;
  const all = fleetMW + m.totals.promised;
  const part = (value) => ((value / goal) * 100).toFixed(2);
  const sections = m.rungs.map((rung) => {
    const claims = m.onRung(rung.id);
    const sized = claims.filter((claim) => claim.mwe > 0), blank = claims.filter((claim) => claim.mwe === 0);
    const small = rung.id !== "said";
    return `<section class="rung g-${rung.id}" aria-labelledby="h-${rung.id}">
<div class="lab"><h2 id="h-${rung.id}">${rung.name}</h2><p class="num">${gw(m.rungMW(rung.id))}</p><p>${rung.line}</p></div>
<div class="body">${drawing(rung.id)}${small && sized.length === 1 ? `<p class="aside">${esc(sized[0].text)}</p>` : small ? `<ul class="names">${sized.map(claimLine).join("")}</ul>` : `<details class="all"><summary>Read these as a list</summary><ul class="names">${claims.map(claimLine).join("")}</ul></details>`}</div>
${blank.length ? `<!-- ${blank.length} claims carry no disclosed size -->` : ""}</section>`;
  });
  const body = `<section class="lead">
<h1>The U.S. has been promised ${gw(m.totals.promised)} of new nuclear power. <mark>${gw(m.totals.underWay)}</mark> is being built or restarted.</h1>
<p>Every block below is a real claim, drawn to one scale and sorted by proof. Tap any block for its source.</p>
${split()}
</section>
<div class="field">
${sections.join("\n")}
</div>
<section class="band">
<h2>${cap(count(tests.length))} test reactors have gone critical since June. None feeds the grid.</h2>
<p>Going critical proves that the physics works. It does not add power, so these count as zero above.</p>
<ul class="tests">${tests.map((item) => `<li><a href="${link(root, projectPath(item.slug))}"><i></i><b>${esc(item.name)}</b><span>${esc(m.company(item.company).name)}</span></a></li>`).join("")}</ul>
</section>
<section class="goal">
<h2>Even if every promise came true, the country would reach ${Math.round(all / 1000)} GW. The federal goal is ${m.federal.goal.gw}.</h2>
<div class="bar" role="img" aria-label="Of ${m.federal.goal.gw} GW: ${gw(fleetMW)} running today, ${gw(m.totals.underWay)} being built or restarted, ${gw(m.totals.promised - m.totals.underWay)} promised, and ${gw(goal - all)} with no project."><i class="have" style="width:${part(fleetMW)}%"></i><i class="work" style="width:${part(m.totals.underWay)}%"></i><i class="hope" style="width:${part(m.totals.promised - m.totals.underWay)}%"></i></div>
<ul class="key"><li><i class="have"></i><b>${gw(fleetMW)}</b> running today, from ${m.fleetNow.units.value} reactors</li><li><i class="work"></i><b>${gw(m.totals.underWay)}</b> being built or restarted</li><li><i class="hope"></i><b>${gw(m.totals.promised - m.totals.underWay)}</b> promised</li><li><i class="none"></i><b>${gw(goal - all)}</b> with no project here</li></ul>
<p class="soft">This assumes that no plant running today closes before 2050. Fleet: ${out(m.fleetNow.capacity.source_url, "EIA, end of " + m.fleetNow.capacity.observation_date.slice(0, 4))}. Goal: ${out(m.federal.goal.source, "Executive Order 14300")}.</p>
</section>
<section class="next">
<h2>${m.moved.later} of the ${m.moved.compared} dates we can compare have moved later</h2>
<p>These power plants are due next. The hollow ring is the first date anyone gave. The solid dot is the latest one.</p>
${axis(ahead)}<ol class="dates">${powerDates.slice(0, 5).map((row) => dateRow(row, root, ahead, false)).join("")}</ol>
<p class="go"><a href="${link(root, "dates")}">See all ${m.dateRows.length} dates</a></p>
</section>
<section class="news" id="latest">
<h2>What changed lately</h2>
<ol class="events">${m.events.slice(0, 7).map((event) => eventItem(event, root)).join("")}</ol>
</section>
${m.capacity.map((claim) => claimCard(claim, root)).join("\n")}`;
  return { path: "", title: siteName, description: `${gw(m.totals.promised)} of new U.S. nuclear power has been promised. ${gw(m.totals.underWay)} is being built or restarted. Every claim with a stated size is drawn to scale, with its source.`, body };
}

/* ---- projects ---- */
const order = ["building", "restarting", "permitted", "review", "signed", "said", "running", "cancelled"];
const groupsOf = () => [
  ...order.map((status) => ({ id: status, name: m.statusNames[status], items: m.projects.filter((item) => item.track === "power" && item.status === status) })),
  { id: "critical", name: "Test reactors that have gone critical", items: m.projects.filter((item) => item.track === "test" && item.status === "critical") },
  { id: "not-critical", name: "Test reactors still to come", items: m.projects.filter((item) => item.track === "test" && item.status !== "critical") },
  { id: "sites", name: "Sites with no reactor chosen", items: m.projects.filter((item) => item.track === "site") },
].filter((group) => group.items.length);
export function projectsPage() {
  const root = "../";
  const groups = groupsOf();
  const states = [["", "Everything"], ["power", "Power plants"], ["test", "Test reactors"], ["site", "Sites"]];
  const body = `<section class="lead small"><h1>${m.projects.length} projects, strongest proof first</h1>
<p>Each one shows the last thing that was documented and what has to happen next.</p></section>
<form class="find" role="search" hidden><label><span>Find a project, company or state</span><input type="search" name="q" autocomplete="off" placeholder="Texas, Oklo, restart"></label><fieldset><legend>Show</legend>${states.map(([value, label], index) => `<label class="pick"><input type="radio" name="track" value="${value}"${index ? "" : " checked"}><span>${label}</span></label>`).join("")}</fieldset><p class="hits" aria-live="polite"></p></form>
${groups.map((group) => `<section class="group"><h2>${esc(group.name)}</h2><ul class="rows">${group.items.map((item) => `<li data-track="${item.track}" data-text="${esc([item.name, item.developer, item.place, item.technology, item.statusLine, m.company(item.company).name].join(" ").toLowerCase())}"><a href="${link(root, projectPath(item.slug))}"><i class="k-${item.track === "site" ? "site" : item.status}"></i><div class="t"><b>${esc(item.name)}</b><span>${esc(item.place)}</span></div><div class="s"><b>${esc(item.statusLine)}</b><span>${esc(item.size)}</span></div><div class="nx"><b>Next</b><span>${esc(item.next)}</span></div></a></li>`).join("")}</ul></section>`).join("\n")}
<section class="group" id="companies"><h2>Companies</h2><ul class="cols">${[...m.companies].sort((a, b) => a.name.localeCompare(b.name)).map((item) => `<li><a href="${link(root, companyPath(item.slug))}">${esc(item.name)}</a></li>`).join("")}</ul></section>
<script src="${root}find.js" defer></script>`;
  return { path: "projects", title: "Projects", description: `${m.projects.length} U.S. nuclear projects, from plants being built to ideas on paper, each with its last documented step and its next one.`, body, root };
}

const ladder = (item) => {
  if (item.track !== "power" || item.status === "cancelled") return "";
  const steps = item.status === "restarting" ? ["Closed", "Being restarted", "Running"] : ["Only said", "Signed", "Asking permission", "Permitted", "Being built", "Running"];
  const here = { said: 0, signed: 1, review: 2, permitted: 3, building: 4, running: 5, restarting: 1 }[item.status];
  const last = item.status === "running" ? steps.length - 1 : here;
  return `<ol class="ladder" aria-label="How far it has come">${steps.map((step, index) => `<li class="${index < last ? "past" : index === last ? "here" : ""}"${index === last ? ' aria-current="step"' : ""}>${step}</li>`).join("")}</ol>`;
};

export function projectPage(item) {
  const root = "../../";
  const own = m.events.filter((event) => event.project === item.slug);
  const claims = m.capacity.filter((claim) => claim.project === item.slug);
  const row = m.dateRows.find((entry) => entry.project.slug === item.slug);
  const c = m.company(item.company);
  const sources = [{ url: item.source, label: item.sourceLabel }, ...item.more];
  const body = `<article class="file">
<p class="back"><a href="${link(root, "projects")}">All projects</a></p>
<h1>${esc(item.name)}</h1>
<p class="where">${esc(item.place)}. ${esc(item.developer)}.</p>
<p class="state k-${item.track === "site" ? "site" : item.status}"><i></i>${esc(item.statusLine)}</p>
<p class="sum">${esc(item.summary)}</p>
${ladder(item)}
<dl class="facts"><div><dt>Size</dt><dd>${esc(item.size)}</dd></div><div><dt>Technology</dt><dd>${esc(item.technology)}</dd></div>${item.programs.length ? `<div><dt>Federal program</dt><dd>${esc(item.programs.join(", "))}</dd></div>` : ""}</dl>
<div class="pair"><section><h2>What is documented</h2><p>${esc(item.latest)}</p><p class="meta"><span>${day(item.latestDate)}</span> ${cite(item.latestSource)}</p></section>
${item.status === "running" || item.status === "cancelled" ? "" : `<section class="todo"><h2>What has to happen next</h2><p>${esc(item.next)}</p>${item.nextOwner ? `<p class="kv"><b>Up to</b> ${esc(item.nextOwner)}</p>` : ""}${item.blocker ? `<p class="kv"><b>In the way</b> ${esc(item.blocker)}</p>` : ""}</section>`}</div>
${row ? `<section><h2>How the date has moved</h2><p>${esc(row.milestone)}: <b class="t-${tone(row)}">${lower(m.slipWords(row))}</b></p>${axis(rangeFor(row))}${track(row, rangeFor(row))}${history(row)}</section>` : ""}
${claims.length ? `<section><h2>Who the power is for</h2><ul class="claims">${claims.map((claim) => `<li><b>${mw(claim.mwe)}</b><div><p>${esc(claim.text)}${claim.note ? ` <span class="soft">${esc(claim.note)}</span>` : ""}</p><p class="meta">${claim.buyer ? `<span>${esc(claim.buyer)}</span> ` : "<span>No buyer named</span> "}${cite(claim.source)}</p></div></li>`).join("")}</ul></section>` : ""}
${own.length ? `<section><h2>What happened, newest first</h2><ol class="events">${own.map((event) => eventItem(event, root, { who: false })).join("")}</ol></section>` : ""}
<section><h2>Sources</h2><ul class="sources">${sources.map((entry) => `<li>${out(entry.url, entry.label)} <span class="soft">${m.voice(entry.url)}</span></li>`).join("")}</ul>
<p class="go"><a href="${link(root, companyPath(c.slug))}">Everything from ${esc(c.name)}</a></p></section>
</article>`;
  return { path: projectPath(item.slug), title: item.name, description: `${item.name}, ${item.place}: ${/^[A-Z]{2}/.test(item.statusLine) ? item.statusLine : item.statusLine[0].toLowerCase() + item.statusLine.slice(1)}. ${item.summary}`, body, root };
}

const fundingGroups = [
  ["Raised from investors", ["Venture equity", "Public offering", "IPO / listing", "Strategic investment"]],
  ["Federal awards and cost share, up to", ["Federal award", "Cost share"]],
  ["Borrowed", ["Federal loan", "Venture debt"]],
  ["Filed, not raised", ["Offering filed"]],
];
export function companyPage(item) {
  const root = "../../";
  // A record counts as the company's if it names the company or one of its projects.
  const ours = (entry) => entry.company === item.slug || (entry.project && m.project(entry.project).company === item.slug);
  const claims = m.capacity.filter(ours).sort((a, b) => m.rungs.findIndex((rung) => rung.id === a.rung) - m.rungs.findIndex((rung) => rung.id === b.rung) || b.mwe - a.mwe);
  const own = m.projects.filter((entry) => entry.company === item.slug);
  const news = m.events.filter(ours);
  const funds = m.money.funding.filter((entry) => entry.company === item.slug);
  const cash = m.money.cash.filter((entry) => entry.company === item.slug).sort((a, b) => b.asOf.localeCompare(a.asOf))[0];
  const goals = m.money.targets.filter((entry) => entry.company === item.slug);
  const rows = m.dateRows.filter((row) => row.project.company === item.slug);
  const range = rows.some((row) => row.first.from < ahead[0]) ? whole : ahead;
  const by = m.rungs.map((rung) => ({ rung, mwe: claims.filter((claim) => claim.rung === rung.id).reduce((t, claim) => t + claim.mwe, 0) })).filter((entry) => entry.mwe);
  const total = by.reduce((t, entry) => t + entry.mwe, 0);
  const body = `<article class="file">
<p class="back"><a href="${link(root, "projects", "#companies")}">All companies</a></p>
<h1>${esc(item.name)}</h1>
<p class="where">${esc(item.role)}${item.ticker ? `. ${esc(item.ticker)}` : ""}.</p>
<p class="sum">${esc(item.summary)}</p>
${total ? `<div class="strip" role="img" aria-label="${by.map((entry) => `${entry.rung.name}: ${mw(entry.mwe)}`).join(", ")}">${by.map((entry) => `<i class="b-${entry.rung.id}" style="flex:${entry.mwe}"></i>`).join("")}</div><ul class="key">${by.map((entry) => `<li><i class="b-${entry.rung.id}"></i><b>${mw(entry.mwe)}</b> ${entry.rung.name.toLowerCase()}</li>`).join("")}</ul>` : ""}
${item.design ? `<dl class="facts"><div><dt>Reactor</dt><dd>${esc(item.design.name)}${item.design.unitMWe ? `, ${item.design.unitMWe} MW each` : ""}</dd></div>${item.design.note ? `<div><dt>Rating</dt><dd>${esc(item.design.note)}</dd></div>` : ""}</dl>` : ""}
${claims.length ? `<section><h2>Power it has claimed</h2><ul class="claims">${claims.map((claim) => `<li><b>${mw(claim.mwe)}</b><div>${chip(claim.rung)}<p>${esc(claim.text)}${claim.note ? ` <span class="soft">${esc(claim.note)}</span>` : ""}</p><p class="meta"><span>${day(claim.date)}</span> ${cite(claim.source)}</p></div></li>`).join("")}</ul></section>` : ""}
${own.length ? `<section><h2>Projects</h2><ul class="mini">${own.map((entry) => `<li><a href="${link(root, projectPath(entry.slug))}"><b>${esc(entry.name)}</b><span>${esc(entry.statusLine)}</span></a></li>`).join("")}</ul></section>` : ""}
${rows.length ? `<section><h2>How its dates have moved</h2>${axis(range)}<ol class="dates">${rows.map((row) => dateRow(row, root, range, false)).join("")}</ol></section>` : ""}
${goals.length ? `<section><h2>What else it is aiming for</h2><ul class="plain">${goals.map((goal) => `<li><p>${esc(goal.target)}</p><p class="meta">${goal.said ? `<span>Said ${day(goal.said)}</span> ` : ""}${cite(goal.source)}</p></li>`).join("")}</ul></section>` : ""}
${funds.length || cash ? `<section><h2>Money</h2>${cash ? `<p class="kv"><b>On hand</b> ${esc(cash.amount)}, as of ${day(cash.asOf)}. ${out(cash.source)}</p>` : ""}${fundingGroups.map(([name, kinds]) => { const rows = funds.filter((entry) => kinds.includes(entry.kind)); return rows.length ? `<h3>${name}</h3><ul class="plain">${rows.map((entry) => `<li><p>${esc(entry.amount)}, ${esc(entry.from_)}</p><p class="meta">${entry.date ? `<span>${day(entry.date)}</span> ` : ""}${cite(entry.source)}</p></li>`).join("")}</ul>` : ""; }).join("")}</section>` : ""}
${news.length ? `<section><h2>What happened, newest first</h2><ol class="events">${news.map((event) => eventItem(event, root, { who: false })).join("")}</ol></section>` : ""}
<section><h2>Source for this profile</h2><p>${cite(item.source)}</p></section>
</article>`;
  return { path: companyPath(item.slug), title: item.name, description: `${item.name}: what it has promised, what is documented, its dates and its money.`, body, root };
}

/* ---- dates ---- */
export function datesPage() {
  const root = "../";
  const block = (title, text, rows, range) => `<section class="group"><h2>${title}</h2><p>${text}</p>${axis(range)}<ol class="dates">${rows.map((row) => dateRow(row, root, range)).join("")}</ol></section>`;
  const body = `<section class="lead small"><h1>${m.moved.later} of ${m.moved.compared} dates have moved later. ${cap(count(m.moved.earlier))} moved earlier.</h1>
<p>When a project slips, the old date tends to disappear. Here every date stays, with who gave it and when.</p>
<ul class="legend"><li><i class="first"></i>First date given</li><li><i class="now late"></i>Latest date, moved later</li><li><i class="now early"></i>Latest date, moved earlier</li><li><i class="done"></i>Happened</li><li><i class="stop"></i>Ended</li><li><u></u>Newest record, ${day(m.newest)}</li></ul></section>
${block("Power plants still to come", "Soonest first, by the latest date given.", powerDates, ahead)}
${block("Test reactors still to come", "These prove a design. They are not power plants.", testDates, ahead)}
${block("Finished or ended", "What became of dates that have already run out.", overDates, whole)}
<section class="group" id="washington"><h2>Washington’s own dates</h2><p>The president set these in May 2025.</p><ul class="wash">${m.federal.deadlines.map((entry) => `<li class="${entry.state}"><b>${entry.due}</b><div><p>${esc(entry.what)}</p><p class="soft">${entry.what.startsWith("400") ? `Today’s fleet is ${gw(m.fleetNow.capacity.value)}.` : esc(entry.result)}</p><p class="meta">${out(entry.order, "The order")} ${entry.source === entry.order ? "" : cite(entry.source)}</p></div><span>${entry.state === "met" ? "Met" : "Open"}</span></li>`).join("")}</ul></section>`;
  return { path: "dates", title: "Dates", description: `When each U.S. nuclear project first said it would run, and what it says now. ${m.moved.later} of ${m.moved.compared} dates have moved later.`, body, root };
}

/* ---- deals ---- */
export function dealsPage() {
  const root = "../";
  const tech = m.buyers("tech"), other = m.buyers("other");
  const max = Math.max(...tech.map((buyer) => buyer.total));
  const bar = (buyer) => `<div class="dbar" role="img" aria-label="${m.dealKinds.map((kind) => `${kind.name}: ${buyer.by[kind.id] ? mw(buyer.by[kind.id]) : "none"}`).join(", ")}">${m.dealKinds.map((kind) => (buyer.by[kind.id] ? `<i class="d-${kind.id}" style="width:${((buyer.by[kind.id] / max) * 100).toFixed(2)}%"></i>` : "")).join("")}</div>`;
  const block = (buyer, bars) => `<li class="buyer"><h3>${esc(buyer.name)}</h3>${bars ? bar(buyer) : ""}<ul class="lines">${m.dealKinds.flatMap((kind) => buyer.deals.filter((deal) => deal.group === kind.id).sort((a, b) => b.mwe - a.mwe).map((deal) => `<li><i class="d-${kind.id}"></i><b>${mw(deal.mwe)}</b><div><p>${esc(deal.seller)}, ${esc(deal.where.replace(/^(Sites|Three sites|Plants|Reactors)\b/, (word) => word.toLowerCase()))}</p><p class="soft">${esc(deal.text)}</p><p class="meta"><span>${day(deal.date)}</span> ${cite(deal.source)}</p></div></li>`)).join("")}</ul></li>`;
  const t = m.techTotals;
  const body = `<section class="lead small"><h1>Tech companies have signed for ${gw(t.existing)} of nuclear power that already exists, and paid to start ${gw(t.funded)} that would be new</h1>
<p>These deals often get added together. They are four different things.</p>
<ul class="four">${m.dealKinds.map((kind) => `<li><i class="d-${kind.id}"></i><b>${gw(t[kind.id])}</b><span>${{ existing: "from plants already running. The buyer changes, but no new power is added.", added: "from closed plants coming back and running plants turned up. This is new power, and the soonest.", funded: "from new reactors where the buyer pays for early work. A power contract would come later.", words: "from frameworks, options and goals with no firm order." }[kind.id]}</span></li>`).join("")}</ul></section>
<section class="group"><h2>Data-center buyers</h2><p>Bars share one scale. Buyers with the most signed come first.</p><ul class="buyers">${tech.map((buyer) => block(buyer, true)).join("")}</ul></section>
<section class="group"><h2>Utilities, towns and the military</h2><ul class="buyers">${other.map((buyer) => block(buyer, false)).join("")}</ul></section>`;
  return { path: "deals", title: "Deals", description: `Who is buying U.S. nuclear power for data centers: ${gw(t.existing)} from plants already running, ${gw(t.added)} from restarts and added output, ${gw(t.funded)} of funded new reactors.`, body, root };
}

/* ---- method ---- */
export const downloads = [
  ["capacity", "Every claim of power, its rung and its source"],
  ["projects", "Projects, with the last documented step and the next one"],
  ["dates", "Every target date, who gave it and when"],
  ["deals", "Buyers, sellers and what kind of deal each one is"],
  ["events", "Dated events"],
  ["companies", "Companies and their reactors"],
  ["money", "Funding, cash and company targets"],
  ["federal", "Federal orders, programs, loans and deadlines"],
  ["fleet", "The national fleet, from EIA"],
];
export const library = [
  ["library/costs", "What reactors have cost and are modeled to cost"],
  ["library/financing", "How reactors get paid for, insured and sited"],
  ["library/buyers", "A wider buyer list, including states and other countries"],
  ["library/reactor-families", "Reactor families and what has run in each"],
];
export const csvFiles = ["capacity", "projects", "dates", "deals", "events"];
export function methodPage() {
  const root = "../";
  const body = `<article class="file"><h1>How this site decides what counts</h1>
<p class="sum">One question decides everything here: what has to be true for this power to exist, and who says so?</p>
<section><h2>The seven rungs</h2><p>Each megawatt sits on the strongest rung its evidence supports, and on only one.</p><dl class="defs">${m.rungs.map((rung) => `<div><dt><i class="b-${rung.id}"></i>${rung.name}</dt><dd>${rung.line}</dd></div>`).join("")}</dl></section>
<section><h2>What is left out of the totals</h2><ul class="dots">
<li>Test reactors count as zero. Going critical is not the same as making electricity.</li>
<li>Reactors abroad are not counted.</li>
<li>Overlapping claims are counted once. Cascade, Beaver Valley and Sullivan County are taken off Amazon’s 5 GW goal, and Hermes 2 stays inside Google’s 500 MW.</li>
<li>Hermes 2 is under construction but is not counted as being built, because its 50 MW design is larger than the one in its NRC permits.</li>
<li>Some agreements give no size: ${m.capacity.filter((claim) => claim.mwe === 0).map((claim) => esc(claim.name)).join(", ")}.</li>
<li>Totals add plants with different rating methods. They are good for comparing sizes, not for grid planning.</li></ul></section>
<section><h2>How a moved date is measured</h2><p>From the middle of the first window given to the middle of the latest one. “2028” means the middle of 2028. “Early 2030s” means 2030 to 2033. “By March 2029” means the end of March 2029. A later date that falls inside the first window does not count as a move.</p></section>
<section><h2>Who is speaking</h2><p>Every source carries a label that says who published it.</p><ul class="dots">${m.voiceList.map((name) => `<li>${name}</li>`).join("")}</ul><p>A company statement is good evidence of what the company promised. It is weak evidence that the thing happened.</p></section>
<section><h2>Two regulators</h2><p>The Nuclear Regulatory Commission licenses commercial plants, with one permit to build and another to operate. The Department of Energy can authorize test reactors under its own rules. A DOE authorization does not let a plant sell power commercially.</p></section>
<section><h2>What this site does not know</h2><p>It is a tracked set of ${m.projects.length} projects, not a national count. An empty field means that no source was found, not that nothing happened. Records run through ${day(m.newest)}.</p></section>
<section id="data"><h2>Take the data</h2><p>The site is built from these files. Reuse them with a link back.</p><ul class="files">${downloads.map(([name, text]) => `<li><p>${text}</p><p><a href="${root}data/${name}.json">JSON</a>${csvFiles.includes(name) ? ` <a href="${root}data/${name}.csv">CSV</a>` : ""}</p></li>`).join("")}</ul><h3>Reference records behind earlier versions</h3><ul class="files">${library.map(([name, text]) => `<li><p>${text}</p><p><a href="${root}data/${name}.json">JSON</a></p></li>`).join("")}</ul></section>
</article>`;
  return { path: "method", title: "Method", description: "How each claim is sorted, what is left out of the totals, how a moved date is measured, and the data to download.", body, root };
}

export const allPages = () => [home(), projectsPage(), datesPage(), dealsPage(), methodPage(), ...m.projects.map(projectPage), ...m.companies.map(companyPage)];
