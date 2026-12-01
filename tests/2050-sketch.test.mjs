import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const html = readFileSync(new URL('../docs/redesign-directions.html', import.meta.url), 'utf8');
const script = html.match(/<script id="capacity-model">([\s\S]*?)<\/script>/)[1];
const { capacityBalance, deploymentPace, reactorMix } = runInNewContext(`${script}; ({capacityBalance,deploymentPace,reactorMix})`);
test('retirements raise replacement demand without changing the net target', () => {
  for (const retired of [0, 20, 100]) {
    const v = capacityBalance(retired);
    assert.equal(v.retained + v.additions, 400);
    assert.equal(v.additions, 300 + retired);
    assert.equal(v.annual * 25, v.additions);
  }
});
test('ten early and fifteen later annual additions reconcile to the goal', () => {
  for (const early of [0, 5, 12, 30]) {
    const v = deploymentPace(early);
    assert.equal(v.points.at(-1).phased, 400);
    assert.equal(v.points[2].phased, 100 + early * 10);
    assert.equal(v.points[0].phased, 100);
    assert.ok(v.later >= 0);
  }
  assert.equal(deploymentPace(5).later, 250 / 15);
});
test('mix preserves shortfalls and surpluses rather than normalizing to 400', () => {
  const example = { retained: 100, uprates: 5, restarts: 5, large: 200, smr: 90, other: 0 };
  assert.equal(reactorMix(example, 1100, 300).gap, 0);
  assert.equal(reactorMix({ ...example, retained: 80 }, 1100, 300).gap, 20);
  assert.equal(reactorMix({ ...example, large: 250 }, 1100, 300).gap, -50);
  assert.equal(reactorMix(example, 1100, 300).smrUnits, 300);
  const zero = Object.fromEntries(Object.keys(example).map(key => [key, 0]));
  assert.equal(reactorMix(zero, 1100, 300).total, 0);
  assert.equal(reactorMix(zero, 1100, 300).gap, 400);
});
test('invalid values cannot create plausible scenario results', () => {
  for (const n of [-1, 101, NaN, Infinity]) assert.throws(() => capacityBalance(n));
  for (const n of [-1, 31, NaN]) assert.throws(() => deploymentPace(n));
  const example = { retained: 100, uprates: 5, restarts: 5, large: 200, smr: 90, other: 0 };
  assert.throws(() => reactorMix(example, 0, 300));
  assert.throws(() => reactorMix(example, 1100, 301));
  assert.throws(() => reactorMix({ ...example, retained: 101 }, 1100, 300));
});
