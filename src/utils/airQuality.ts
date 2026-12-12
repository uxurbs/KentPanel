export interface AqiCategoryInfo {
  level: 'good' | 'moderate' | 'sensitive' | 'unhealthy' | 'very_unhealthy' | 'hazardous';
  label: string;
  advice: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
  barColor: string;
}

export function classifyAqi(aqi: number): AqiCategoryInfo {
  if (aqi <= 50) {
    return {
      level: 'good',
      label: 'İyi',
      advice: 'Hava kalitesi temiz; açık hava etkinlikleri için uygun.',
      textClass: 'text-emerald-700 dark:text-emerald-400',
      bgClass: 'bg-emerald-500/10',
      borderClass: 'border-emerald-500/25',
      barColor: '#16A34A',
    };
  }
  if (aqi <= 100) {
    return {
      level: 'moderate',
      label: 'Orta',
      advice: 'Genel olarak kabul edilebilir; hassas gruplar uzun efordan kaçınmalı.',
      textClass: 'text-amber-700 dark:text-amber-400',
      bgClass: 'bg-amber-500/10',
      borderClass: 'border-amber-500/25',
      barColor: '#D97706',
    };
  }
  if (aqi <= 150) {
    return {
      level: 'sensitive',
      label: 'Hassas Gruplar İçin Sağlıksız',
      advice: 'Astım ve solunum hassasiyeti olanlar açık hava süresini kısıtlamalı.',
      textClass: 'text-orange-700 dark:text-orange-400',
      bgClass: 'bg-orange-500/10',
      borderClass: 'border-orange-500/25',
      barColor: '#EA580C',
    };
  }
  if (aqi <= 200) {
    return {
      level: 'unhealthy',
      label: 'Sağlıksız',
      advice: 'Herkes dış mekanda yoğun fiziksel aktiviteyi azaltmalı.',
      textClass: 'text-red-700 dark:text-red-400',
      bgClass: 'bg-red-500/10',
      borderClass: 'border-red-500/25',
      barColor: '#DC2626',
    };
  }
  if (aqi <= 300) {
    return {
      level: 'very_unhealthy',
      label: 'Çok Sağlıksız',
      advice: 'Pencereleri kapalı tutun ve dışarıda uzun süre kalmayın.',
      textClass: 'text-rose-800 dark:text-rose-400',
      bgClass: 'bg-rose-500/15',
      borderClass: 'border-rose-500/30',
      barColor: '#BE123C',
    };
  }
  return {
    level: 'hazardous',
    label: 'Tehlikeli',
    advice: 'Acil durum dışında dışarı çıkmayın; iç ortam havasını filtreleyin.',
    textClass: 'text-rose-900 dark:text-rose-300',
    bgClass: 'bg-rose-600/15',
    borderClass: 'border-rose-600/35',
    barColor: '#9F1239',
  };
}

export const AQI_BAR_MAX = 200;

export function getAqiProgressPercent(aqi: number): number {
  const clamped = Math.max(0, Math.min(aqi, AQI_BAR_MAX));
  return Math.round((clamped / AQI_BAR_MAX) * 1000) / 10;
}

export type WeatherIconKind =
  | 'sun'
  | 'partly-cloudy'
  | 'cloud'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'storm';

export interface WeatherConditionInfo {
  label: string;
  icon: WeatherIconKind;
}

export function describeWeatherCode(code: number): WeatherConditionInfo {
  if (code === 0) {
    return { label: 'Açık', icon: 'sun' };
  }
  if (code === 1 || code === 2) {
    return { label: 'Az Bulutlu', icon: 'partly-cloudy' };
  }
  if (code === 3) {
    return { label: 'Çok Bulutlu', icon: 'cloud' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Sisli', icon: 'fog' };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: 'Yağmurlu', icon: 'rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Kar Yağışlı', icon: 'snow' };
  }
  if (code >= 95 && code <= 99) {
    return { label: 'Gök Gürültülü Sağanak', icon: 'storm' };
  }
  return { label: 'Parçalı Bulutlu', icon: 'partly-cloudy' };
}
