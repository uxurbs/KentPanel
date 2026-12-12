import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyAqi,
  describeWeatherCode,
  getAqiProgressPercent,
} from './airQuality';

test('classifyAqi maps AQI thresholds accurately in Turkish', () => {
  assert.equal(classifyAqi(25).label, 'İyi');
  assert.equal(classifyAqi(50).level, 'good');
  assert.equal(classifyAqi(75).label, 'Orta');
  assert.equal(classifyAqi(125).level, 'sensitive');
  assert.equal(classifyAqi(175).label, 'Sağlıksız');
  assert.equal(classifyAqi(250).level, 'very_unhealthy');
  assert.equal(classifyAqi(350).label, 'Tehlikeli');
});

test('getAqiProgressPercent maps 0-200+ AQI scale accurately and clamps between 0 and 100', () => {
  assert.equal(getAqiProgressPercent(-10), 0);
  assert.equal(getAqiProgressPercent(0), 0);
  assert.equal(getAqiProgressPercent(50), 25);
  assert.equal(getAqiProgressPercent(68), 34);
  assert.ok(getAqiProgressPercent(68) > getAqiProgressPercent(50));
  assert.equal(getAqiProgressPercent(100), 50);
  assert.equal(getAqiProgressPercent(150), 75);
  assert.equal(getAqiProgressPercent(200), 100);
  assert.equal(getAqiProgressPercent(450), 100);
});

test('describeWeatherCode maps WMO codes to Turkish descriptions and icon keys', () => {
  assert.deepEqual(describeWeatherCode(0), { label: 'Açık', icon: 'sun' });
  assert.deepEqual(describeWeatherCode(3), { label: 'Çok Bulutlu', icon: 'cloud' });
  assert.deepEqual(describeWeatherCode(61), { label: 'Yağmurlu', icon: 'rain' });
  assert.deepEqual(describeWeatherCode(73), { label: 'Kar Yağışlı', icon: 'snow' });
  assert.deepEqual(describeWeatherCode(95), {
    label: 'Gök Gürültülü Sağanak',
    icon: 'storm',
  });
});
