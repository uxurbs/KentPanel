export type ShakeSensitivity = 'high' | 'medium' | 'low';

export interface EarthquakeEvent {
  id: string;
  magnitude: number;
  depthKm: number;
  place: string;
  lat: number;
  lon: number;
  timeIso: string;
  source: 'EMSC' | 'USGS' | 'Önbellek';
}

export interface ShakeSample {
  x: number;
  y: number;
  z: number;
}

const SENSITIVITY_THRESHOLD_MS2: Record<ShakeSensitivity, number> = {
  high: 2.6,
  medium: 4.5,
  low: 7.2,
};

const PWAVE_PRECURSOR_THRESHOLD_MS2: Record<ShakeSensitivity, number> = {
  high: 1.1,
  medium: 1.7,
  low: 2.5,
};

/**
 * Computes net acceleration delta above baseline gravity (~9.81 m/s^2)
 * or delta between consecutive samples to detect sharp tremor/shaking.
 */
export function computeAccelerationDelta(
  current: ShakeSample,
  previous: ShakeSample | null
): number {
  if (!previous) {
    const mag = Math.sqrt(
      current.x * current.x + current.y * current.y + current.z * current.z
    );
    return Math.abs(mag - 9.81);
  }

  const dx = current.x - previous.x;
  const dy = current.y - previous.y;
  const dz = current.z - previous.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function isPWavePrecursorDetected(
  deltaMs2: number,
  sensitivity: ShakeSensitivity
): boolean {
  return (
    deltaMs2 >= PWAVE_PRECURSOR_THRESHOLD_MS2[sensitivity] &&
    deltaMs2 < SENSITIVITY_THRESHOLD_MS2[sensitivity]
  );
}

export function isShakeDetected(
  deltaMs2: number,
  sensitivity: ShakeSensitivity
): boolean {
  return deltaMs2 >= SENSITIVITY_THRESHOLD_MS2[sensitivity];
}

export function getShakeThreshold(sensitivity: ShakeSensitivity): number {
  return SENSITIVITY_THRESHOLD_MS2[sensitivity];
}

export function getPWaveThreshold(sensitivity: ShakeSensitivity): number {
  return PWAVE_PRECURSOR_THRESHOLD_MS2[sensitivity];
}

export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export interface MagnitudeSeverityInfo {
  label: string;
  textClass: string;
}

export function classifyMagnitude(mag: number): MagnitudeSeverityInfo {
  if (mag >= 5.0) {
    return {
      label: 'Şiddetli',
      textClass: 'text-red-700 dark:text-red-400',
    };
  }
  if (mag >= 4.0) {
    return {
      label: 'Orta',
      textClass: 'text-orange-700 dark:text-orange-400',
    };
  }
  if (mag >= 3.0) {
    return {
      label: 'Hafif',
      textClass: 'text-amber-700 dark:text-amber-400',
    };
  }
  return {
    label: 'Düşük',
    textClass: 'text-slate-600 dark:text-slate-400',
  };
}

export function isNearbySignificantQuake(
  event: EarthquakeEvent,
  userLat: number,
  userLon: number,
  maxAgeMinutes = 15
): boolean {
  const eventTime = new Date(event.timeIso).getTime();
  if (Number.isNaN(eventTime)) return false;
  const ageMinutes = (Date.now() - eventTime) / 60000;
  if (ageMinutes < 0 || ageMinutes > maxAgeMinutes) return false;

  const dist = calculateDistanceKm(userLat, userLon, event.lat, event.lon);
  return event.magnitude >= 5.0 || (event.magnitude >= 4.0 && dist <= 150);
}

export interface GyroSample {
  alpha: number;
  beta: number;
  gamma: number;
}

export interface OrientationSample {
  beta: number;
  gamma: number;
}

export interface MultiSensorEvaluation {
  accelDelta: number;
  gyroDegPerSec: number;
  tiltDeltaDeg: number;
  pWaveDetected: boolean;
  sWaveDetected: boolean;
}

const GYRO_SHAKE_THRESHOLD_DPS: Record<ShakeSensitivity, number> = {
  high: 28,
  medium: 45,
  low: 72,
};

const TILT_SHAKE_THRESHOLD_DEG: Record<ShakeSensitivity, number> = {
  high: 4.5,
  medium: 7.5,
  low: 12.0,
};

export function computeGyroscopeMagnitude(sample: GyroSample | null): number {
  if (!sample) return 0;
  return Math.sqrt(
    sample.alpha * sample.alpha +
      sample.beta * sample.beta +
      sample.gamma * sample.gamma
  );
}

export function computeTiltDelta(
  current: OrientationSample | null,
  previous: OrientationSample | null
): number {
  if (!current || !previous) return 0;
  const dBeta = current.beta - previous.beta;
  const dGamma = current.gamma - previous.gamma;
  return Math.sqrt(dBeta * dBeta + dGamma * dGamma);
}

export function evaluateMultiSensorSeismic(params: {
  accelDelta: number;
  gyro: GyroSample | null;
  tiltDeltaDeg: number;
  sensitivity: ShakeSensitivity;
}): MultiSensorEvaluation {
  const gyroDegPerSec = computeGyroscopeMagnitude(params.gyro);
  const sWaveFromAccel = isShakeDetected(params.accelDelta, params.sensitivity);
  const sWaveFromGyroTilt =
    gyroDegPerSec >= GYRO_SHAKE_THRESHOLD_DPS[params.sensitivity] &&
    params.tiltDeltaDeg >= TILT_SHAKE_THRESHOLD_DEG[params.sensitivity];

  const sWaveDetected = sWaveFromAccel || sWaveFromGyroTilt;
  const pWaveDetected =
    !sWaveDetected &&
    (isPWavePrecursorDetected(params.accelDelta, params.sensitivity) ||
      (gyroDegPerSec >= GYRO_SHAKE_THRESHOLD_DPS[params.sensitivity] * 0.45 &&
        params.accelDelta >= getPWaveThreshold(params.sensitivity) * 0.6));

  return {
    accelDelta: params.accelDelta,
    gyroDegPerSec,
    tiltDeltaDeg: params.tiltDeltaDeg,
    pWaveDetected,
    sWaveDetected,
  };
}

export function getSensorSampleIntervalMs(powerSaverActive: boolean): number {
  return powerSaverActive ? 220 : 120;
}

export function isTurkeyBoundingBox(lat: number, lon: number): boolean {
  return lat >= 35.5 && lat <= 42.5 && lon >= 25.5 && lon <= 45.0;
}

export interface WaveArrivalEstimate {
  distanceKm: number;
  pWaveRemainingSec: number;
  sWaveRemainingSec: number;
  sWaveTotalSec: number;
  elapsedSec: number;
  isEarlyWarningCandidate: boolean;
}

/**
 * Estimates P-wave (~6.0 km/s) and destructive S-wave (~3.5 km/s) arrival times
 * from an already-ruptured earthquake epicenter to the user's coordinates.
 */
export function estimateWaveArrival(
  event: EarthquakeEvent,
  userLat: number,
  userLon: number,
  nowMs: number = Date.now()
): WaveArrivalEstimate {
  const distanceKm = calculateDistanceKm(userLat, userLon, event.lat, event.lon);
  const depth = Math.max(1, event.depthKm);
  const hypoKm = Math.sqrt(distanceKm * distanceKm + depth * depth);

  const pWaveTravelSec = hypoKm / 6.0;
  const sWaveTravelSec = hypoKm / 3.5;

  const originMs = new Date(event.timeIso).getTime();
  const elapsedSec = Number.isNaN(originMs)
    ? 9999
    : Math.max(0, (nowMs - originMs) / 1000);

  const pWaveRemainingSec = Math.max(0, Math.round(pWaveTravelSec - elapsedSec));
  const sWaveRemainingSec = Math.max(0, Math.round(sWaveTravelSec - elapsedSec));

  const isEarlyWarningCandidate =
    event.magnitude >= 4.0 &&
    distanceKm <= 350 &&
    elapsedSec <= 180 &&
    (sWaveRemainingSec > 0 || (event.magnitude >= 4.5 && distanceKm <= 160 && elapsedSec <= 45));

  return {
    distanceKm,
    pWaveRemainingSec,
    sWaveRemainingSec,
    sWaveTotalSec: Math.round(sWaveTravelSec),
    elapsedSec: Math.round(elapsedSec),
    isEarlyWarningCandidate,
  };
}
