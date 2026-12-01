import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const html = readFileSync(new URL('../docs/redesign-directions.html', import.meta.url), 'utf8');
const script = html.match(/<script id="website-routing">([\s\S]*?)<\/script>/)[1];
const { pageForHash, navForPage } = runInNewContext(`${script}; ({pageForHash,navForPage})`);
test('every internal page link resolves to a rendered section', () => {
  const sections = new Set([...html.matchAll(/data-page="([^"]+)"/g)].map(match => match[1]));
  for (const [, hash] of html.matchAll(/href="(#[^"]+)"/g)) {
    if (hash === '#content') continue;
    assert.notEqual(pageForHash(hash), 'not-found', hash);
    assert.ok(sections.has(pageForHash(hash)), hash);
  }
});
test('direct project links retain project navigation and unknown routes are explicit', () => {
  assert.equal(pageForHash(''), 'overview');
  assert.equal(pageForHash('#content'), 'overview');
  assert.equal(pageForHash('#project-clinch'), 'project-clinch');
  assert.equal(navForPage('project-clinch'), 'projects');
  assert.equal(navForPage('fleet'), 'overview');
  assert.equal(pageForHash('#unknown'), 'not-found');
  assert.equal(pageForHash('#<script>'), 'not-found');
});
