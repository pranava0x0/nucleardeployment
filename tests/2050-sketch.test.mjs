import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { loadData, sourcedRecords } from '../scripts/lib/records.mjs';
import { chartMarkup, policyMarkup, referenceCapacity } from '../scripts/tracker/render.mjs';
const html = readFileSync(new URL('../docs/redesign-directions.html', import.meta.url), 'utf8');
const script = html.match(/<script id="website-routing">([\s\S]*?)<\/script>/)[1];
const { pageForHash, navForPage } = runInNewContext(`${script}; ({pageForHash,navForPage})`);
const model = JSON.parse(html.match(/<script id="deployment-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const canonical = await loadData();

test('all local page links resolve, including retained preview bookmarks', () => {
  const sections = new Set([...html.matchAll(/data-page="([^"]+)"/g)].map(match => match[1]));
  for (const [, hash] of html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/href="(#[^"]+)"/g)) {
    if (hash === '#content') continue;
    assert.notEqual(pageForHash(hash), 'not-found', hash);
    assert.ok(sections.has(pageForHash(hash)), hash);
  }
  assert.equal(pageForHash(''), 'overview');
  assert.equal(pageForHash('#project-clinch'), 'project-clinch-river-bwrx-300');
  assert.equal(navForPage('project-clinch-river-bwrx-300'), 'projects');
  assert.equal(pageForHash('#industry'), 'government');
  assert.equal(pageForHash('#fleet'), 'sources');
  assert.equal(pageForHash('#unknown'), 'not-found');
  assert.equal(pageForHash('#<script>'), 'not-found');
});

test('public tracker and preview share the complete canonical dataset', () => {
  assert.equal(readFileSync(new URL('../public/tracker.html',import.meta.url),'utf8'), html);
  assert.deepEqual(model.projects, canonical.projects);
  assert.deepEqual(model.actions, canonical.deploymentPolicyActions);
  assert.deepEqual(model.history, canonical.fleetStatistics.filter(row=>row.metric==='operable_net_summer_capacity').map(row=>({year:Number(row.observation_date.slice(0,4)),gw:row.value/1000})));
  for(const action of model.actions) {
    assert.ok(sourcedRecords(canonical).some(row=>row.kind==='deployment.policy' && row.source===action.source));
    for(const slug of action.projects) assert.ok(model.projects.some(project=>project.slug===slug));
    assert.ok(action.conditions && action.overlap && action.date && action.basis);
  }
});

test('reference pace reaches the goal without counting policy scope as delivered capacity', () => {
  const last=model.history.at(-1);
  assert.equal(referenceCapacity(last.year,last,model.target),last.gw);
  assert.equal(referenceCapacity(2050,last,model.target),400);
  assert.equal(referenceCapacity(2030,last,model.target),157.504);
  const changed={...model,actions:model.actions.map(action=>({...action,scopeGW:999}))};
  assert.equal(chartMarkup(model),chartMarkup(changed));
  assert.match(chartMarkup(model), /not a forecast/);
  assert.doesNotMatch(chartMarkup(model,375,'history'), /data-series="reference"/);
  assert.match(chartMarkup(model,375,'history'), /90 to 100 GW/);
  assert.equal(model.history.at(-1).year,2025);
});

test('non-capacity policies never receive a fabricated GW bar and overlap stays disclosed', () => {
  for(const action of model.actions.filter(action=>action.scopeGW===null)) {
    assert.doesNotMatch(policyMarkup(action,model.gap), /class="scope-track"/);
  }
  for(const id of ['constellation','vistra','restarts']) {
    const action=model.actions.find(action=>action.id===id);
    assert.match(policyMarkup(action,model.gap),/UPRISE/);
    assert.match(policyMarkup(action,model.gap),/Not delivered capacity/);
  }
  assert.match(model.actions.find(action=>action.id==='fuel').basis,/not independently reviewed/);
});

// A refresh must update the scale and accessible description together.
test('future fleet editions stay inside the chart and update its dates', () => {
  const refreshed = {...model, history:[...model.history,{year:2026,gw:103}]};
  const history = chartMarkup(refreshed,375,'history');
  assert.match(history,/2021–2026/);
  assert.match(history,/90 to 104 GW/);
  assert.doesNotMatch(history,/NaN|Infinity/);
  assert.match(chartMarkup(refreshed),/dashed line from 2026/);
  assert.doesNotMatch(chartMarkup({...model,history:[model.history.at(-1)]},375,'history'),/NaN|Infinity/);
});
