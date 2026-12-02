#!/usr/bin/env node
import {readFile, writeFile} from 'node:fs/promises';
import {loadData} from './lib/records.mjs';
import {escapeHTML as e, chartMarkup, policyMarkup, referenceCapacity} from './tracker/render.mjs';
const root = new URL('../', import.meta.url);
const data = await loadData();
const history = data.fleetStatistics.filter(row => row.metric === 'operable_net_summer_capacity').map(row => ({year:Number(row.observation_date.slice(0,4)),gw:row.value/1000})).sort((a,b)=>a.year-b.year);
const baseline = history.at(-1);
const target = data.deploymentTarget;
const gap = target.gw-baseline.gw;
const model = {history,target,gap,reviewedAt:data.deploymentReviewedAt,actions:data.deploymentPolicyActions,projects:data.projects};
const projectLink = project => `#project-${project.slug}`;
const projectCard = project => `<a class="project-card" href="${projectLink(project)}"><div class="rating">${e(project.capacity)}</div><h3>${e(project.name)}</h3><p>${e(project.location)}</p><p>${e(project.status)}</p><span class="read">View project →</span></a>`;
const projectDetails = project => `<section data-page="project-${e(project.slug)}" hidden><a class="back" href="#projects">← All projects</a><h1>${e(project.name)}</h1><p class="lede">${e(project.summary)}</p><div class="detail-grid"><div class="reading"><h2>Latest documented event</h2><p>${e(project.latest)}</p><p class="note">${e(project.latestDate)} · ${e(project.verification)}</p><h2>Next required decision</h2><p>${e(project.next)}</p><p><b>Responsible:</b> ${e(project.nextOwner)}</p><h2>Delivery constraints</h2><p>${e(project.blocker)}</p><a href="${e(project.source)}" target="_blank" rel="noreferrer">${e(project.sourceLabel)} ↗</a></div><dl class="facts"><div><dt>Project rating</dt><dd class="rating">${e(project.capacity)}</dd></div><div><dt>Developer</dt><dd>${e(project.developer)}</dd></div><div><dt>Location</dt><dd>${e(project.location)}</dd></div><div><dt>Technology</dt><dd>${e(project.technology)}</dd></div><div><dt>Reactor role</dt><dd>${e(project.reactorRole)}</dd></div><div><dt>Documented status</dt><dd>${e(project.status)}</dd></div></dl></div></section>`;
const featuredSlugs = ['natrium-kemmerer','long-mott-xe-100','clinch-river-bwrx-300'];
const pages = ['overview','projects','government','sources','target','not-found',...data.projects.map(project=>'project-'+project.slug)];
const routing = `const pages = ${JSON.stringify(pages)};\nfunction pageForHash(hash) {\n const value = hash.replace(/^#/, '');\n const aliases = {industry:'government',fleet:'sources','project-clinch':'project-clinch-river-bwrx-300','project-long-mott':'project-long-mott-xe-100','project-kronos':'project-uiuc-kronos'};\n const page = aliases[value] || value;\n return !page || page === 'content' ? 'overview' : pages.includes(page) ? page : 'not-found';\n}\nfunction navForPage(page) { return page.startsWith('project-') || page === 'projects' ? 'projects' : page === 'government' ? 'government' : 'overview'; }`;
const replacements = {
 STYLE:await readFile(new URL('scripts/tracker/style.css',root),'utf8'),
 CHART:chartMarkup(model),
 NUMBERS:`<div class="number"><p>Recorded fleet</p><strong>${baseline.gw.toFixed(2)} <span>GW</span></strong><span>Net summer capacity, year-end ${baseline.year}</span></div><div class="number"><p>Approximate gap</p><strong>${gap.toFixed(1)} <span>GW</span></strong><span>To the 400 GW target, before replacements</span></div><div class="number"><p>Reference pace</p><strong>${(referenceCapacity(baseline.year+1,baseline,target)-baseline.gw).toFixed(1)} <span>GW/yr</span></strong><span>Net additions averaged over ${target.year-baseline.year} years</span></div>`,
 OPTIONS:data.deploymentPolicyActions.map(action=>`<option value="${e(action.id)}">${e(action.title)}</option>`).join(''),
 FIRST_POLICY:policyMarkup(data.deploymentPolicyActions[0],gap),
 COUNT:String(data.projects.length),
 FEATURED:featuredSlugs.map(slug=>projectCard(data.projects.find(project=>project.slug===slug))).join(''),
 REGIONS:'<option value="">All regions</option>'+[...new Set(data.projects.map(project=>project.region))].sort().map(region=>`<option>${e(region)}</option>`).join(''),
 ROLES:'<option value="">All roles</option>'+[...new Set(data.projects.map(project=>project.reactorRole))].sort().map(role=>`<option>${e(role)}</option>`).join(''),
 PROJECTS:data.projects.map(project=>`<a class="project-row" data-project="${e(project.slug)}" href="${projectLink(project)}"><div><h2>${e(project.name)}</h2><p>${e(project.location)} · ${e(project.developer)}</p></div><div class="stage">${e(project.status)}<p>${e(project.latestDate)} · ${e(project.reactorRole)}</p></div><div class="rating${project.capacity.length > 50 ? ' capacity-note' : ''}">${e(project.capacity)} →</div></a>`).join('\n'),
 GOVERNMENT:data.deploymentPolicyActions.map(action=>`<article class="government-card">${policyMarkup(action,gap,false)}</article>`).join('\n'),
 HISTORY_TABLE:`<table class="history-table"><caption>U.S. annual operable net summer capacity</caption><thead><tr><th scope="col">Year-end</th><th scope="col">Capacity (GW)</th></tr></thead><tbody>${history.map(row=>`<tr><th scope="row">${row.year}</th><td>${row.gw.toFixed(3)}</td></tr>`).join('')}</tbody></table>`,
 BASELINE_YEAR:String(baseline.year),
 REFERENCE_FORMULA:`For each year after ${baseline.year}: ${baseline.gw} + (${target.gw} − ${baseline.gw}) × (year − ${baseline.year}) ÷ ${target.year-baseline.year}, in GW.`,
 TARGET_URL:e(target.source),
 PROJECT_DETAILS:data.projects.map(projectDetails).join('\n'),
 DATA:JSON.stringify(model).replace(/</g,'\\u003c'),
 ROUTING:routing,
 CLIENT:[e.toString(),chartMarkup.toString(),policyMarkup.toString(),await readFile(new URL('scripts/tracker/client.js',root),'utf8')].join('\n')
};
const template=await readFile(new URL('scripts/tracker/template.html',root),'utf8');
const html=template.replace(/\/\*([A-Z_]+)\*\//g,(_,key)=>{
 if (!(key in replacements)) throw new Error(`Unknown template key: ${key}`);
 return replacements[key];
}).replace(/[ \t]+$/gm, '');
for (const path of ['docs/redesign-directions.html','public/tracker.html']) {
 const url=new URL(path,root);
 if(process.argv.includes('--check')) {
  if(await readFile(url,'utf8')!==html) throw new Error(`${path} is stale. Run npm run data:tracker.`);
 } else await writeFile(url,html);
}
console.log(`2050 tracker: ${history.length} annual observations, ${data.projects.length} projects, ${data.deploymentPolicyActions.length} policy actions${process.argv.includes('--check')?' checked':''}.`);
