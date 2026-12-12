import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SETTINGS,
  formatTemperature,
  isValidNotificationTime,
  mergeStoredSettings,
  shouldTriggerScheduledNotification,
} from './settings';

test('formatTemperature converts Celsius to Fahrenheit accurately', () => {
  assert.equal(formatTemperature(0, 'celsius'), 0);
  assert.equal(formatTemperature(0, 'fahrenheit'), 32);
  assert.equal(formatTemperature(20, 'fahrenheit'), 68);
  assert.equal(formatTemperature(12, 'celsius'), 12);
});

test('isValidNotificationTime validates 24h HH:MM strings', () => {
  assert.equal(isValidNotificationTime('08:30'), true);
  assert.equal(isValidNotificationTime('23:59'), true);
  assert.equal(isValidNotificationTime('24:00'), false);
  assert.equal(isValidNotificationTime('8:30'), false);
});

test('shouldTriggerScheduledNotification fires once per day at configured time', () => {
  const settings = {
    ...DEFAULT_SETTINGS,
    dailyNotificationEnabled: true,
    notificationTime: '09:15',
  };

  assert.equal(
    shouldTriggerScheduledNotification(settings, '09:15', '2026-12-12', null),
    true
  );
  assert.equal(
    shouldTriggerScheduledNotification(settings, '09:15', '2026-12-12', '2026-12-12'),
    false
  );
  assert.equal(
    shouldTriggerScheduledNotification(settings, '09:14', '2026-12-12', null),
    false
  );
  assert.equal(
    shouldTriggerScheduledNotification(
      { ...settings, dailyNotificationEnabled: false },
      '09:15',
      '2026-12-12',
      null
    ),
    false
  );
});

test('mergeStoredSettings falls back cleanly on invalid or partial payloads', () => {
  const merged = mergeStoredSettings({
    language: 'az',
    theme: 'dark',
    notificationTime: '21:45',
    tempUnit: 'fahrenheit',
    aqiAlertThreshold: 999, // invalid -> fallback
  });
  assert.equal(merged.language, 'az');
  assert.equal(merged.theme, 'dark');
  assert.equal(merged.notificationTime, '21:45');
  assert.equal(merged.tempUnit, 'fahrenheit');
  assert.equal(merged.aqiAlertThreshold, DEFAULT_SETTINGS.aqiAlertThreshold);

  const fallbackLang = mergeStoredSettings({ language: 'xx' });
  assert.equal(fallbackLang.language, DEFAULT_SETTINGS.language);
});
