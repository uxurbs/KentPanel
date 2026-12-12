import { Droplets, Gauge, Thermometer, Wind } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { WeatherData } from '../types/environment';
import { describeWeatherCode } from '../utils/airQuality';
import {
  formatTemperature,
  getTemperatureSymbol,
  type TemperatureUnit,
} from '../utils/settings';
import { WeatherIcon } from './WeatherIcon';

interface WeatherCardProps {
  weather: WeatherData | null;
  loading: boolean;
  locationLabel: string;
  tempUnit: TemperatureUnit;
}

export function WeatherCard({
  weather,
  loading,
  locationLabel,
  tempUnit,
}: WeatherCardProps) {
  const { t, localeCode } = useLanguage();

  if (loading || !weather) {
    return (
      <section
        id="hava-durumu"
        aria-label={t.weather.title}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between min-h-[270px]"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="h-12 w-28 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="grid grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        </div>
      </section>
    );
  }

  const condition = describeWeatherCode(weather.weatherCode);
  const conditionLabel = t.weather.conditions[condition.icon] ?? condition.label;
  const symbol = getTemperatureSymbol(tempUnit);

  return (
    <section
      id="hava-durumu"
      aria-label={t.weather.title}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-4"
    >
      {/* Header metadata line (unboxed) */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.weather.title}
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {locationLabel} <span aria-hidden="true">·</span> {t.weather.updated} {weather.updatedAt}
          </p>
        </div>
        <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
          {weather.source === 'live' ? t.weather.live : t.weather.cached}
        </span>
      </div>

      {/* Primary Temperature + Core Metrics */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <WeatherIcon kind={condition.icon} className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
          <div>
            <div className="flex items-baseline gap-2">
              <span
                data-testid="weather-temp"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 tabular-nums"
              >
                {formatTemperature(weather.temperature, tempUnit)}
                {symbol}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                {conditionLabel}
              </span>
            </div>
            <p
              data-testid="weather-sun-summary"
              className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums"
            >
              {t.weather.feelsLike} {formatTemperature(weather.apparentTemperature, tempUnit)}
              {symbol} <span aria-hidden="true">·</span> UV {weather.uvIndex}{' '}
              <span aria-hidden="true">·</span> {t.weather.sunrise} {weather.sunrise}{' '}
              <span aria-hidden="true">·</span> {t.weather.sunset} {weather.sunset}
            </p>
          </div>
        </div>

        {/* Compact 3-metric cluster */}
        <dl className="grid grid-cols-3 gap-3 sm:gap-4 text-left sm:text-right">
          <div>
            <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 flex items-center sm:justify-end gap-1">
              <Droplets className="w-3 h-3" aria-hidden="true" />
              {t.weather.humidity}
            </dt>
            <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              %{weather.humidity}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 flex items-center sm:justify-end gap-1">
              <Wind className="w-3 h-3" aria-hidden="true" />
              {t.weather.wind}
            </dt>
            <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              {weather.windSpeed} km/h
            </dd>
          </div>
          <div>
            <dt className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 flex items-center sm:justify-end gap-1">
              <Gauge className="w-3 h-3" aria-hidden="true" />
              {t.weather.pressure}
            </dt>
            <dd className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              {weather.surfacePressure} hPa
            </dd>
          </div>
        </dl>
      </div>

      {/* Hourly & 4-Day Compact Strip separated by hairline dividers */}
      <div className="pt-2 sm:pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-2.5 sm:gap-4">
        <div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1 sm:mb-2">
            {t.weather.nextHours}
          </p>
          <div className="grid grid-cols-6 gap-1 text-center">
            {weather.hourly.map((slot) => {
              const slotCond = describeWeatherCode(slot.weatherCode);
              return (
                <div key={slot.time} className="py-0.5 sm:py-1">
                  <div className="font-mono text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {slot.time}
                  </div>
                  <div className="flex justify-center my-0.5 sm:my-1">
                    <WeatherIcon kind={slotCond.icon} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="font-mono text-[11px] sm:text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {formatTemperature(slot.temp, tempUnit)}°
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 lg:pt-0 lg:border-t-0 lg:border-l lg:border-slate-100 lg:dark:border-slate-800 lg:pl-4">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1 sm:mb-2 flex items-center gap-1">
            <Thermometer className="w-3 h-3" aria-hidden="true" />
            {t.weather.fourDay}
          </p>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {weather.daily.map((day, idx) => {
              const dayCond = describeWeatherCode(day.weatherCode);
              const dayName =
                idx === 0
                  ? t.weather.today
                  : idx === 1
                    ? t.weather.tomorrow
                    : new Date(`${day.date}T12:00:00`).toLocaleDateString(
                        localeCode,
                        { weekday: 'short' }
                      );

              return (
                <div
                  key={day.date}
                  className="py-0.5 sm:py-1 flex items-center justify-between text-[11px] sm:text-xs gap-2"
                >
                  <span className="font-medium text-slate-700 dark:text-slate-300 w-16 truncate">
                    {dayName}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <WeatherIcon kind={dayCond.icon} className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] sm:text-[11px] tabular-nums">
                      %{day.precipitationProb}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-slate-900 dark:text-slate-100 tabular-nums">
                    {formatTemperature(day.tempMin, tempUnit)}° /{' '}
                    <strong>{formatTemperature(day.tempMax, tempUnit)}°</strong>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
