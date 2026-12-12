import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDistanceKm,
  classifyMagnitude,
  computeAccelerationDelta,
  computeTiltDelta,
  estimateWaveArrival,
  evaluateMultiSensorSeismic,
  getSensorSampleIntervalMs,
  isNearbySignificantQuake,
  isPWavePrecursorDetected,
  isShakeDetected,
  isTurkeyBoundingBox,
  type EarthquakeEvent,
} from './earthquake';

test('computeAccelerationDelta detects sudden tremor above sensitivity threshold', () => {
  const calmDelta = computeAccelerationDelta({ x: 0.1, y: 0.1, z: 9.81 }, null);
  assert.ok(calmDelta < 0.2);
  assert.equal(isShakeDetected(calmDelta, 'high'), false);

  const shakeDelta = computeAccelerationDelta(
    { x: 4.5, y: -3.2, z: 12.4 },
    { x: 0.0, y: 0.0, z: 9.81 }
  );
  assert.ok(shakeDelta > 5.0);
  assert.equal(isShakeDetected(shakeDelta, 'high'), true);
  assert.equal(isShakeDetected(shakeDelta, 'medium'), true);
});

test('isPWavePrecursorDetected catches micro-tremor below main alarm threshold', () => {
  assert.equal(isPWavePrecursorDetected(0.4, 'medium'), false);
  assert.equal(isPWavePrecursorDetected(2.1, 'medium'), true);
  assert.equal(isPWavePrecursorDetected(5.2, 'medium'), false);
});

test('evaluateMultiSensorSeismic fuses accelerometer, gyroscope, and tilt readings', () => {
  const calm = evaluateMultiSensorSeismic({
    accelDelta: 0.2,
    gyro: { alpha: 1, beta: 1, gamma: 0.5 },
    tiltDeltaDeg: 0.3,
    sensitivity: 'medium',
  });
  assert.equal(calm.pWaveDetected, false);
  assert.equal(calm.sWaveDetected, false);

  const tiltSway = evaluateMultiSensorSeismic({
    accelDelta: 2.2,
    gyro: { alpha: 30, beta: 32, gamma: 25 },
    tiltDeltaDeg: 9.0,
    sensitivity: 'medium',
  });
  assert.equal(tiltSway.sWaveDetected, true);
  assert.equal(computeTiltDelta({ beta: 10, gamma: 5 }, { beta: 10, gamma: 2 }), 3);
  assert.equal(getSensorSampleIntervalMs(true), 220);
  assert.equal(getSensorSampleIntervalMs(false), 120);
});

test('calculateDistanceKm calculates Istanbul to Ankara distance accurately', () => {
  const dist = calculateDistanceKm(40.9903, 29.0297, 39.9032, 32.8597);
  assert.ok(dist > 330 && dist < 370);
});

test('classifyMagnitude maps seismic magnitude ranges to Turkish labels', () => {
  assert.equal(classifyMagnitude(2.4).label, 'Düşük');
  assert.equal(classifyMagnitude(3.5).label, 'Hafif');
  assert.equal(classifyMagnitude(4.4).label, 'Orta');
  assert.equal(classifyMagnitude(5.8).label, 'Şiddetli');
});

test('isNearbySignificantQuake triggers for recent nearby M>=4.0 or national M>=5.0', () => {
  const recentNearby: EarthquakeEvent = {
    id: 'eq-1',
    magnitude: 4.3,
    depthKm: 10,
    place: 'Marmara Denizi',
    lat: 40.85,
    lon: 28.95,
    timeIso: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    source: 'EMSC',
  };
  assert.equal(isNearbySignificantQuake(recentNearby, 40.99, 29.02), true);

  const oldEvent: EarthquakeEvent = {
    ...recentNearby,
    timeIso: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  };
  assert.equal(isNearbySignificantQuake(oldEvent, 40.99, 29.02), false);
});

test('estimateWaveArrival computes S-wave lead time for recent nearby earthquakes', () => {
  const now = Date.now();
  // ~105 km west of Istanbul (Tekirdag/Marmara), ruptured 6s ago
  const event: EarthquakeEvent = {
    id: 'eq-eew',
    magnitude: 5.1,
    depthKm: 10,
    place: 'Marmara Denizi - Tekirdağ Açıkları',
    lat: 40.95,
    lon: 27.78,
    timeIso: new Date(now - 6000).toISOString(),
    source: 'EMSC',
  };

  const est = estimateWaveArrival(event, 40.99, 29.03, now);
  assert.ok(est.distanceKm >= 95 && est.distanceKm <= 115);
  assert.ok(est.sWaveRemainingSec >= 18 && est.sWaveRemainingSec <= 32);
  assert.equal(est.isEarlyWarningCandidate, true);
  assert.equal(isTurkeyBoundingBox(event.lat, event.lon), true);
  assert.equal(isTurkeyBoundingBox(35.0, 10.0), false);
});
