import { useState } from 'react';
import {
  BatteryCharging,
  Bell,
  Globe,
  Monitor,
  Moon,
  RotateCcw,
  Send,
  Sun,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getShakeThreshold, type ShakeSensitivity } from '../utils/earthquake';
import { LANGUAGE_OPTIONS } from '../utils/i18n';
import type { PowerSaverMode } from '../utils/power';
import type {
  AppLanguage,
  AppSettings,
  TemperatureUnit,
  ThemePreference,
} from '../utils/settings';

interface SettingsPanelProps {
  settings: AppSettings;
  powerSaverActive: boolean;
  notificationPermission: NotificationPermission | 'unsupported';
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onResetSettings: () => void;
  onClearLocalData: () => void;
  onRequestNotificationPermission: () => void;
  onSendTestNotification: () => void;
}

export function SettingsPanel({
  settings,
  powerSaverActive,
  notificationPermission,
  onUpdateSettings,
  onResetSettings,
  onClearLocalData,
  onRequestNotificationPermission,
  onSendTestNotification,
}: SettingsPanelProps) {
  const { t } = useLanguage();
  const [confirmClear, setConfirmClear] = useState(false);

  const permissionLabel =
    notificationPermission === 'granted'
      ? t.settings.permGranted
      : notificationPermission === 'denied'
        ? t.settings.permDenied
        : notificationPermission === 'unsupported'
          ? t.settings.permUnsupported
          : t.settings.permDefault;

  return (
    <section
      id="ayarlar"
      aria-label={t.settings.title}
      className="space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            {t.settings.title}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.settings.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetSettings}
          className="h-9 px-3 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.settings.resetDefaults}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Left Column: Language, Appearance & Daily Notification Schedule */}
        <div className="space-y-4">
          {/* Language, Appearance & Units */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            <div className="p-5 space-y-3.5">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t.settings.langAppearanceTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.settings.langAppearanceDesc}
                </p>
              </div>

              {/* Language Picker */}
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="settings-language"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span>{t.settings.languageLabel}</span>
                </label>
                <select
                  id="settings-language"
                  data-testid="settings-language-select"
                  value={settings.language}
                  onChange={(e) =>
                    onUpdateSettings({ language: e.target.value as AppLanguage })
                  }
                  className="h-9 px-3 text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Theme Mode */}
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t.settings.themeMode}
                </span>
                <div
                  role="radiogroup"
                  aria-label={t.settings.themeMode}
                  className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
                >
                  {(
                    [
                      { key: 'light', label: t.settings.light, Icon: Sun },
                      { key: 'dark', label: t.settings.dark, Icon: Moon },
                      { key: 'system', label: t.settings.system, Icon: Monitor },
                    ] as const
                  ).map(({ key, label, Icon }) => {
                    const active = settings.theme === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-testid={`theme-option-${key}`}
                        onClick={() => onUpdateSettings({ theme: key as ThemePreference })}
                        className={`py-2 px-2 text-xs font-medium rounded-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-medium text-slate-900 dark:text-slate-100">
                  {t.settings.tempUnit}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.settings.tempUnitDesc}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label={t.settings.tempUnit}
                className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0"
              >
                {(
                  [
                    { key: 'celsius', label: '°C' },
                    { key: 'fahrenheit', label: '°F' },
                  ] as const
                ).map((unit) => {
                  const active = settings.tempUnit === unit.key;
                  return (
                    <button
                      key={unit.key}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        onUpdateSettings({ tempUnit: unit.key as TemperatureUnit })
                      }
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {unit.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <BatteryCharging
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-slate-900 dark:text-slate-100">
                    {t.settings.powerSaverTitle}
                  </span>
                </div>
                <span
                  data-testid="power-saver-status"
                  className="text-[11px] font-medium text-slate-500 dark:text-slate-400"
                >
                  {powerSaverActive ? t.settings.powerActive : t.settings.powerStandby}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label={t.settings.powerSaverTitle}
                className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
              >
                {(
                  [
                    { key: 'auto', label: t.settings.powerAuto },
                    { key: 'always', label: t.settings.powerAlways },
                    { key: 'off', label: t.settings.powerOff },
                  ] as const
                ).map((opt) => {
                  const active = settings.powerSaverMode === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      data-testid={`power-mode-${opt.key}`}
                      onClick={() =>
                        onUpdateSettings({ powerSaverMode: opt.key as PowerSaverMode })
                      }
                      className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {t.settings.powerDesc}
              </p>
            </div>
          </div>

          {/* Daily Summary Notification Time */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {t.settings.dailyNotifTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.settings.dailyNotifDesc}
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    data-testid="daily-notif-toggle"
                    checked={settings.dailyNotificationEnabled}
                    onChange={(e) =>
                      onUpdateSettings({ dailyNotificationEnabled: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-sky-600 focus:ring-sky-600 cursor-pointer"
                  />
                  <span>{settings.dailyNotificationEnabled ? t.settings.on : t.settings.off}</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="settings-notification-time"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {t.settings.notifTimeLabel}
                </label>
                <input
                  id="settings-notification-time"
                  data-testid="notification-time-input"
                  type="time"
                  value={settings.notificationTime}
                  disabled={!settings.dailyNotificationEnabled}
                  onChange={(e) => {
                    if (e.target.value) {
                      onUpdateSettings({ notificationTime: e.target.value });
                    }
                  }}
                  className="h-9 px-3 font-mono text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:border-sky-600 disabled:opacity-50"
                />
              </div>
            </div>

            <div className="p-5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-500 dark:text-slate-400">
                  {t.settings.browserPermLabel}{' '}
                </span>
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {permissionLabel}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {notificationPermission === 'default' && (
                  <button
                    type="button"
                    onClick={onRequestNotificationPermission}
                    className="h-8 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.settings.grantPerm}</span>
                  </button>
                )}

                <button
                  type="button"
                  data-testid="test-notification-btn"
                  onClick={onSendTestNotification}
                  className="h-8 px-3 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.settings.sendTestNotif}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Earthquake & AQI Thresholds + Data Controls */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            <div className="p-5 space-y-4">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t.settings.alertsTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.settings.alertsDesc}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="settings-aqi-threshold"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {t.settings.aqiThresholdLabel}
                  </label>
                  <select
                    id="settings-aqi-threshold"
                    value={settings.aqiAlertThreshold}
                    onChange={(e) =>
                      onUpdateSettings({ aqiAlertThreshold: Number(e.target.value) })
                    }
                    className="h-9 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
                  >
                    <option value={100}>100 AQI ({t.aqi.levels.sensitive.label})</option>
                    <option value={150}>150 AQI ({t.aqi.levels.unhealthy.label})</option>
                    <option value={200}>200 AQI ({t.aqi.levels.very_unhealthy.label})</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="settings-quake-interval"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {t.settings.quakeIntervalLabel}
                  </label>
                  <select
                    id="settings-quake-interval"
                    value={settings.earthquakeRefreshSeconds}
                    onChange={(e) =>
                      onUpdateSettings({
                        earthquakeRefreshSeconds: Number(e.target.value),
                      })
                    }
                    className="h-9 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
                  >
                    <option value={15}>{t.settings.sec15}</option>
                    <option value={30}>{t.settings.sec30}</option>
                    <option value={60}>{t.settings.sec60}</option>
                    <option value={120}>{t.settings.min2}</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="settings-default-sensitivity"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {t.settings.defaultSensLabel}
                  </label>
                  <select
                    id="settings-default-sensitivity"
                    value={settings.defaultShakeSensitivity}
                    onChange={(e) =>
                      onUpdateSettings({
                        defaultShakeSensitivity: e.target.value as ShakeSensitivity,
                      })
                    }
                    className="h-9 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
                  >
                    <option value="high">
                      {t.earthquake.sensHigh} ({getShakeThreshold('high')} m/s²)
                    </option>
                    <option value="medium">
                      {t.earthquake.sensMedium} ({getShakeThreshold('medium')} m/s²)
                    </option>
                    <option value="low">
                      {t.earthquake.sensLow} ({getShakeThreshold('low')} m/s²)
                    </option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="settings-quake-minmag"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {t.settings.defaultMinMagLabel}
                  </label>
                  <select
                    id="settings-quake-minmag"
                    value={settings.earthquakeMinMagnitude}
                    onChange={(e) =>
                      onUpdateSettings({
                        earthquakeMinMagnitude: Number(e.target.value),
                      })
                    }
                    className="h-9 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
                  >
                    <option value={0}>{t.settings.allEvents}</option>
                    <option value={3}>{t.settings.mag3Plus}</option>
                    <option value={4}>{t.settings.mag4Plus}</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <label className="flex items-center justify-between gap-3 text-xs cursor-pointer">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {t.settings.alarmSoundToggle}
                </span>
                <input
                  type="checkbox"
                  checked={settings.alarmSoundEnabled}
                  onChange={(e) =>
                    onUpdateSettings({ alarmSoundEnabled: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-sky-600 focus:ring-sky-600 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-3 text-xs cursor-pointer">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {t.settings.alarmVibToggle}
                </span>
                <input
                  type="checkbox"
                  checked={settings.alarmVibrationEnabled}
                  onChange={(e) =>
                    onUpdateSettings({ alarmVibrationEnabled: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-sky-600 focus:ring-sky-600 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Local Data Management */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.settings.clearDataTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.settings.clearDataDesc}
              </p>
            </div>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="h-9 px-3 text-xs font-medium text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-950/60 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.settings.clearDataBtn}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="h-8 px-3 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                >
                  {t.settings.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearLocalData();
                    setConfirmClear(false);
                  }}
                  className="h-8 px-3 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                >
                  {t.settings.confirmDelete}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
