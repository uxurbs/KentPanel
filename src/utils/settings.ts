import type { ShakeSensitivity } from './earthquake';
import type { PowerSaverMode } from './power';

export type ThemePreference = 'light' | 'dark' | 'system';
export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type AppLanguage = 'tr' | 'en' | 'az' | 'kk' | 'uz' | 'ky' | 'tk';

export const SUPPORTED_LANGUAGES: readonly AppLanguage[] = [
  'tr',
  'en',
  'az',
  'kk',
  'uz',
  'ky',
  'tk',
] as const;

export function isSupportedLanguage(val: unknown): val is AppLanguage {
  return typeof val === 'string' && SUPPORTED_LANGUAGES.includes(val as AppLanguage);
}

export interface AppSettings {
  language: AppLanguage;
  theme: ThemePreference;
  dailyNotificationEnabled: boolean;
  notificationTime: string; // HH:MM 24h format
  tempUnit: TemperatureUnit;
  aqiAlertThreshold: number;
  earthquakeRefreshSeconds: number;
  defaultShakeSensitivity: ShakeSensitivity;
  earthquakeMinMagnitude: number;
  alarmSoundEnabled: boolean;
  alarmVibrationEnabled: boolean;
  powerSaverMode: PowerSaverMode;
}

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'tr',
  theme: 'light',
  dailyNotificationEnabled: true,
  notificationTime: '08:30',
  tempUnit: 'celsius',
  aqiAlertThreshold: 100,
  earthquakeRefreshSeconds: 30,
  defaultShakeSensitivity: 'medium',
  earthquakeMinMagnitude: 0,
  alarmSoundEnabled: true,
  alarmVibrationEnabled: true,
  powerSaverMode: 'auto',
};

export function formatTemperature(tempCelsius: number, unit: TemperatureUnit): number {
  if (unit === 'fahrenheit') {
    return Math.round((tempCelsius * 9) / 5 + 32);
  }
  return Math.round(tempCelsius);
}

export function getTemperatureSymbol(unit: TemperatureUnit): '°C' | '°F' {
  return unit === 'fahrenheit' ? '°F' : '°C';
}

export function isValidNotificationTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function shouldTriggerScheduledNotification(
  settings: AppSettings,
  currentHHMM: string,
  todayKey: string,
  lastNotifiedDate: string | null
): boolean {
  if (!settings.dailyNotificationEnabled) return false;
  if (!isValidNotificationTime(settings.notificationTime)) return false;
  if (lastNotifiedDate === todayKey) return false;
  return currentHHMM === settings.notificationTime;
}

export function mergeStoredSettings(raw: unknown): AppSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }
  const obj = raw as Partial<AppSettings>;
  return {
    language: isSupportedLanguage(obj.language)
      ? obj.language
      : DEFAULT_SETTINGS.language,
    theme:
      obj.theme === 'light' || obj.theme === 'dark' || obj.theme === 'system'
        ? obj.theme
        : DEFAULT_SETTINGS.theme,
    dailyNotificationEnabled:
      typeof obj.dailyNotificationEnabled === 'boolean'
        ? obj.dailyNotificationEnabled
        : DEFAULT_SETTINGS.dailyNotificationEnabled,
    notificationTime:
      typeof obj.notificationTime === 'string' &&
      isValidNotificationTime(obj.notificationTime)
        ? obj.notificationTime
        : DEFAULT_SETTINGS.notificationTime,
    tempUnit:
      obj.tempUnit === 'celsius' || obj.tempUnit === 'fahrenheit'
        ? obj.tempUnit
        : DEFAULT_SETTINGS.tempUnit,
    aqiAlertThreshold:
      typeof obj.aqiAlertThreshold === 'number' &&
      [100, 150, 200].includes(obj.aqiAlertThreshold)
        ? obj.aqiAlertThreshold
        : DEFAULT_SETTINGS.aqiAlertThreshold,
    earthquakeRefreshSeconds:
      typeof obj.earthquakeRefreshSeconds === 'number' &&
      [15, 30, 60, 120].includes(obj.earthquakeRefreshSeconds)
        ? obj.earthquakeRefreshSeconds
        : DEFAULT_SETTINGS.earthquakeRefreshSeconds,
    defaultShakeSensitivity:
      obj.defaultShakeSensitivity === 'high' ||
      obj.defaultShakeSensitivity === 'medium' ||
      obj.defaultShakeSensitivity === 'low'
        ? obj.defaultShakeSensitivity
        : DEFAULT_SETTINGS.defaultShakeSensitivity,
    earthquakeMinMagnitude:
      typeof obj.earthquakeMinMagnitude === 'number' &&
      [0, 3, 4].includes(obj.earthquakeMinMagnitude)
        ? obj.earthquakeMinMagnitude
        : DEFAULT_SETTINGS.earthquakeMinMagnitude,
    alarmSoundEnabled:
      typeof obj.alarmSoundEnabled === 'boolean'
        ? obj.alarmSoundEnabled
        : DEFAULT_SETTINGS.alarmSoundEnabled,
    alarmVibrationEnabled:
      typeof obj.alarmVibrationEnabled === 'boolean'
        ? obj.alarmVibrationEnabled
        : DEFAULT_SETTINGS.alarmVibrationEnabled,
    powerSaverMode:
      obj.powerSaverMode === 'auto' ||
      obj.powerSaverMode === 'always' ||
      obj.powerSaverMode === 'off'
        ? obj.powerSaverMode
        : DEFAULT_SETTINGS.powerSaverMode,
  };
}
