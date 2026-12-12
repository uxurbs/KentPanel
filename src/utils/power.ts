export type PowerSaverMode = 'auto' | 'always' | 'off';

export const ENV_CACHE_TTL_MS = 10 * 60 * 1000; // 10 dakika önbellek

export function resolvePowerSaverActive(
  mode: PowerSaverMode,
  isMobileViewport: boolean,
  lowBattery: boolean,
  saveData: boolean
): boolean {
  if (mode === 'always') return true;
  if (mode === 'off') return false;
  return isMobileViewport || lowBattery || saveData;
}

export function getEffectiveEarthquakeIntervalMs(
  baseSeconds: number,
  powerSaverActive: boolean,
  sensorActive: boolean,
  isQuakeViewVisible: boolean
): number | null {
  if (!sensorActive && !isQuakeViewVisible) {
    return null;
  }
  if (powerSaverActive) {
    const minSec = sensorActive ? 60 : 120;
    return Math.max(baseSeconds, minSec) * 1000;
  }
  return baseSeconds * 1000;
}

export function isCacheFresh(
  fetchedAtMs: number,
  nowMs: number,
  ttlMs = ENV_CACHE_TTL_MS
): boolean {
  if (fetchedAtMs <= 0 || nowMs < fetchedAtMs) return false;
  return nowMs - fetchedAtMs < ttlMs;
}
