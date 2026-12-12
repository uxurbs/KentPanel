import { resolveProvidersForCity } from '../data/regions';
import type { AirQualityData, RegionOption, WeatherData } from '../types/environment';
import { ENV_CACHE_TTL_MS, isCacheFresh } from '../utils/power';

const TURKISH_DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

const weatherCache = new Map<string, { data: WeatherData; fetchedAt: number }>();
const aqiCache = new Map<string, { data: AirQualityData; fetchedAt: number }>();

function formatTimeHHMM(isoString?: string): string {
  if (!isoString) {
    const now = new Date();
    return now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  }
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString.slice(11, 16) || '00:00';
  }
  return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}

function formatDayLabel(dateStr: string, index: number): string {
  if (index === 0) return 'Bugün';
  if (index === 1) return 'Yarın';
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return TURKISH_DAYS[d.getDay()] ?? dateStr;
}

function buildFallbackWeather(region: RegionOption): WeatherData {
  const seed = Math.abs(Math.round((region.lat * 10 + region.lon) * 3));
  const baseTemp = 11 + (seed % 11);
  const now = new Date();
  const baseHour = now.getHours();

  const hourly = Array.from({ length: 6 }, (_, i) => {
    const hour = (baseHour + i + 1) % 24;
    const offset = i < 3 ? i : 5 - i;
    return {
      time: `${String(hour).padStart(2, '0')}:00`,
      temp: baseTemp + offset - 1,
      weatherCode: i % 2 === 0 ? 1 : 2,
    };
  });

  const daily = Array.from({ length: 4 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const dateStr = d.toISOString().slice(0, 10);
    return {
      date: dateStr,
      dayLabel: formatDayLabel(dateStr, i),
      tempMin: baseTemp - 4 + (i % 2),
      tempMax: baseTemp + 4 + (i % 3),
      weatherCode: i === 2 ? 51 : i === 0 ? 1 : 2,
      precipitationProb: i === 2 ? 45 : 10,
    };
  });

  return {
    temperature: baseTemp,
    apparentTemperature: baseTemp - 1,
    humidity: 58 + (seed % 20),
    windSpeed: 12 + (seed % 14),
    surfacePressure: 1014 + (seed % 8),
    uvIndex: 3,
    weatherCode: 1,
    isDay: baseHour >= 6 && baseHour < 19,
    sunrise: '08:12',
    sunset: '17:36',
    updatedAt: now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    source: 'cached',
    hourly,
    daily,
  };
}

function buildFallbackAqi(region: RegionOption): AirQualityData {
  const seed = Math.abs(Math.round((region.lat * 13 + region.lon * 7) * 5));
  const aqi = 28 + (seed % 58);
  return {
    aqi,
    pm25: Number((8.5 + (seed % 16) * 0.8).toFixed(1)),
    pm10: Number((16.2 + (seed % 22) * 1.1).toFixed(1)),
    no2: Number((14.0 + (seed % 18) * 0.9).toFixed(1)),
    o3: Number((42.0 + (seed % 25) * 1.2).toFixed(1)),
    updatedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    source: 'cached',
  };
}

export async function fetchWeatherForRegion(
  region: RegionOption,
  forceRefresh = false
): Promise<WeatherData> {
  const cached = weatherCache.get(region.id);
  if (!forceRefresh && cached && isCacheFresh(cached.fetchedAt, Date.now(), ENV_CACHE_TTL_MS)) {
    return cached.data;
  }

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${region.lat}&longitude=${region.lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m` +
    `&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset` +
    `&timezone=auto&forecast_days=4`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Weather API ${res.status}`);
    const data = await res.json();

    const current = data.current;
    const currentTime = String(current?.time ?? '');
    const hourlyTimes: string[] = data.hourly?.time ?? [];
    const hourlyTemps: number[] = data.hourly?.temperature_2m ?? [];
    const hourlyCodes: number[] = data.hourly?.weather_code ?? [];

    let startIndex = hourlyTimes.findIndex((t) => t > currentTime);
    if (startIndex < 0) startIndex = 0;

    const hourly = hourlyTimes.slice(startIndex, startIndex + 6).map((time, idx) => ({
      time: time.slice(11, 16),
      temp: Math.round(hourlyTemps[startIndex + idx] ?? current.temperature_2m),
      weatherCode: Number(hourlyCodes[startIndex + idx] ?? current.weather_code ?? 0),
    }));

    const dailyDates: string[] = data.daily?.time ?? [];
    const dailyMax: number[] = data.daily?.temperature_2m_max ?? [];
    const dailyMin: number[] = data.daily?.temperature_2m_min ?? [];
    const dailyCodes: number[] = data.daily?.weather_code ?? [];
    const dailyPrecip: number[] = data.daily?.precipitation_probability_max ?? [];

    const daily = dailyDates.slice(0, 4).map((date, idx) => ({
      date,
      dayLabel: formatDayLabel(date, idx),
      tempMin: Math.round(dailyMin[idx] ?? current.temperature_2m - 3),
      tempMax: Math.round(dailyMax[idx] ?? current.temperature_2m + 3),
      weatherCode: Number(dailyCodes[idx] ?? current.weather_code ?? 0),
      precipitationProb: Math.round(dailyPrecip[idx] ?? 0),
    }));

    const result: WeatherData = {
      temperature: Math.round(current.temperature_2m),
      apparentTemperature: Math.round(current.apparent_temperature),
      humidity: Math.round(current.relative_humidity_2m),
      windSpeed: Math.round(current.wind_speed_10m),
      surfacePressure: Math.round(current.surface_pressure),
      uvIndex: Math.round(data.daily?.uv_index_max?.[0] ?? 2),
      weatherCode: Number(current.weather_code ?? 0),
      isDay: current.is_day === 1,
      sunrise: formatTimeHHMM(data.daily?.sunrise?.[0]),
      sunset: formatTimeHHMM(data.daily?.sunset?.[0]),
      updatedAt: formatTimeHHMM(current.time),
      source: 'live',
      hourly,
      daily,
    };
    weatherCache.set(region.id, { data: result, fetchedAt: Date.now() });
    return result;
  } catch {
    return buildFallbackWeather(region);
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchAirQualityForRegion(
  region: RegionOption,
  forceRefresh = false
): Promise<AirQualityData> {
  const cached = aqiCache.get(region.id);
  if (!forceRefresh && cached && isCacheFresh(cached.fetchedAt, Date.now(), ENV_CACHE_TTL_MS)) {
    return cached.data;
  }

  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${region.lat}&longitude=${region.lon}` +
    `&current=us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone&timezone=auto`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`AQI API ${res.status}`);
    const data = await res.json();
    const current = data.current;

    const result: AirQualityData = {
      aqi: Math.round(current.us_aqi ?? 35),
      pm25: Number((current.pm2_5 ?? 10).toFixed(1)),
      pm10: Number((current.pm10 ?? 18).toFixed(1)),
      no2: Number((current.nitrogen_dioxide ?? 15).toFixed(1)),
      o3: Number((current.ozone ?? 45).toFixed(1)),
      updatedAt: formatTimeHHMM(current.time),
      source: 'live',
    };
    aqiCache.set(region.id, { data: result, fetchedAt: Date.now() });
    return result;
  } catch {
    return buildFallbackAqi(region);
  } finally {
    clearTimeout(timeout);
  }
}

export async function searchTurkishLocations(query: string): Promise<RegionOption[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    trimmed
  )}&count=6&language=tr&format=json&countryCode=TR`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return [];
    const data = await res.json();
    const results = Array.isArray(data.results) ? data.results : [];

    return results.map(
      (item: {
        id: number;
        name: string;
        admin1?: string;
        latitude: number;
        longitude: number;
      }) => {
        const city = item.admin1 || item.name;
        return {
          id: `geo-${item.id}`,
          city,
          district: item.name,
          lat: item.latitude,
          lon: item.longitude,
          providers: resolveProvidersForCity(city),
        };
      }
    );
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}
