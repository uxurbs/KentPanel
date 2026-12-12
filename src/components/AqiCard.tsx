import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { AirQualityData } from '../types/environment';
import { classifyAqi, getAqiProgressPercent } from '../utils/airQuality';

interface AqiCardProps {
  airQuality: AirQualityData | null;
  loading: boolean;
  aqiAlertThreshold: number;
}

export function AqiCard({
  airQuality,
  loading,
  aqiAlertThreshold,
}: AqiCardProps) {
  const { t } = useLanguage();

  if (loading || !airQuality) {
    return (
      <section
        id="hava-indeksi"
        aria-label={t.aqi.title}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between min-h-[270px]"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="h-12 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="grid grid-cols-4 gap-2 pt-3">
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        </div>
      </section>
    );
  }

  const info = classifyAqi(airQuality.aqi);
  const localizedLevel = t.aqi.levels[info.level];
  const progress = getAqiProgressPercent(airQuality.aqi);
  const aboveThreshold = airQuality.aqi >= aqiAlertThreshold;

  const StatusIcon =
    info.level === 'good'
      ? CheckCircle2
      : info.level === 'moderate' || info.level === 'sensitive'
        ? AlertTriangle
        : ShieldAlert;

  return (
    <section
      id="hava-indeksi"
      aria-label={t.aqi.title}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-4"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.aqi.title}
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.aqi.scale} <span aria-hidden="true">·</span> {airQuality.updatedAt}
          </p>
        </div>
        <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
          {airQuality.source === 'live' ? t.aqi.live : t.aqi.cached}
        </span>
      </div>

      {/* Main AQI Score & Category */}
      <div className="space-y-2 sm:space-y-3">
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span
              data-testid="aqi-score"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 tabular-nums"
            >
              {airQuality.aqi}
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
              AQI
            </span>
          </div>
          <div className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold ${info.textClass}`}>
            <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span data-testid="aqi-label">{localizedLevel.label}</span>
          </div>
        </div>

        {/* Clean segmented AQI scale bar (0 - 200+ linear scale) */}
        <div>
          <div
            className="relative h-2 sm:h-2.5 w-full rounded-sm bg-slate-100 dark:bg-slate-800 overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.min(Math.max(airQuality.aqi, 0), 200)}
            aria-valuemin={0}
            aria-valuemax={200}
            aria-label={`${t.aqi.title} ${airQuality.aqi}, ${localizedLevel.label}`}
          >
            <div
              data-testid="aqi-progress-fill"
              className="h-full"
              style={{ width: `${progress}%`, backgroundColor: info.barColor }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[25%] w-px bg-white/75 dark:bg-slate-900/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[50%] w-px bg-white/75 dark:bg-slate-900/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[75%] w-px bg-white/75 dark:bg-slate-900/75"
            />
          </div>
          <div className="relative h-4 text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-1 tabular-nums">
            <span className="absolute left-0 top-0">{t.aqi.zeroGood}</span>
            <span className="absolute left-[25%] -translate-x-1/2 top-0">50</span>
            <span className="absolute left-[50%] -translate-x-1/2 top-0">100</span>
            <span className="absolute left-[75%] -translate-x-1/2 top-0">150</span>
            <span className="absolute right-0 top-0">200+</span>
          </div>
        </div>

        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-snug sm:leading-relaxed">
          {localizedLevel.advice}
        </p>

        {aboveThreshold && (
          <p className="text-[11px] sm:text-xs font-semibold text-red-700 dark:text-red-400">
            {t.aqi.thresholdWarnPrefix} {aqiAlertThreshold} {t.aqi.thresholdWarnSuffix}
          </p>
        )}
      </div>

      {/* Pollutant Breakdown Table (Hairline separated, tabular numerals) */}
      <dl className="pt-2 sm:pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-4 gap-2">
        <div>
          <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">PM2.5</dt>
          <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
            {airQuality.pm25}
          </dd>
          <dd className="text-[10px] text-slate-400 dark:text-slate-500">µg/m³</dd>
        </div>
        <div>
          <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">PM10</dt>
          <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
            {airQuality.pm10}
          </dd>
          <dd className="text-[10px] text-slate-400 dark:text-slate-500">µg/m³</dd>
        </div>
        <div>
          <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">NO₂</dt>
          <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
            {airQuality.no2}
          </dd>
          <dd className="text-[10px] text-slate-400 dark:text-slate-500">µg/m³</dd>
        </div>
        <div>
          <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">O₃</dt>
          <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
            {airQuality.o3}
          </dd>
          <dd className="text-[10px] text-slate-400 dark:text-slate-500">µg/m³</dd>
        </div>
      </dl>
    </section>
  );
}
