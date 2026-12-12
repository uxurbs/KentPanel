import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getEffectiveEarthquakeIntervalMs,
  isCacheFresh,
  resolvePowerSaverActive,
} from './power';

test('resolvePowerSaverActive handles auto, always, and off modes cleanly', () => {
  assert.equal(resolvePowerSaverActive('always', false, false, false), true);
  assert.equal(resolvePowerSaverActive('off', true, true, true), false);
  assert.equal(resolvePowerSaverActive('auto', true, false, false), true);
  assert.equal(resolvePowerSaverActive('auto', false, true, false), true);
  assert.equal(resolvePowerSaverActive('auto', false, false, true), true);
  assert.equal(resolvePowerSaverActive('auto', false, false, false), false);
});

test('getEffectiveEarthquakeIntervalMs pauses polling when quake view hidden and sensor off', () => {
  assert.equal(getEffectiveEarthquakeIntervalMs(30, false, false, false), null);
  assert.equal(getEffectiveEarthquakeIntervalMs(30, true, false, false), null);
  assert.equal(getEffectiveEarthquakeIntervalMs(30, true, false, true), 120000);
  assert.equal(getEffectiveEarthquakeIntervalMs(30, true, true, false), 60000);
  assert.equal(getEffectiveEarthquakeIntervalMs(30, false, false, true), 30000);
});

test('isCacheFresh respects TTL window', () => {
  const base = 1_700_000_000_000;
  assert.equal(isCacheFresh(base, base + 5 * 60_000, 10 * 60_000), true);
  assert.equal(isCacheFresh(base, base + 11 * 60_000, 10 * 60_000), false);
  assert.equal(isCacheFresh(0, base, 10 * 60_000), false);
});
