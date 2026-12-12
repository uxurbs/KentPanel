import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
} from 'lucide-react';
import type { WeatherIconKind } from '../utils/airQuality';

interface WeatherIconProps {
  kind: WeatherIconKind;
  className?: string;
}

export function WeatherIcon({ kind, className = 'w-5 h-5' }: WeatherIconProps) {
  switch (kind) {
    case 'sun':
      return <Sun className={`${className} text-amber-500`} aria-hidden="true" />;
    case 'partly-cloudy':
      return <CloudSun className={`${className} text-sky-600 dark:text-sky-400`} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={`${className} text-slate-500 dark:text-slate-400`} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={`${className} text-slate-400 dark:text-slate-500`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-blue-600 dark:text-blue-400`} aria-hidden="true" />;
    case 'snow':
      return <CloudSnow className={`${className} text-cyan-600 dark:text-cyan-400`} aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className={`${className} text-indigo-600 dark:text-indigo-400`} aria-hidden="true" />;
  }
}
