export type UtilityType = 'electricity' | 'gas' | 'water';

export type OutageStatus = 'active' | 'planned' | 'user_reported';

export interface UtilityProviders {
  electricity: { name: string; url: string };
  gas: { name: string; url: string };
  water: { name: string; url: string };
}

export interface RegionOption {
  id: string;
  city: string;
  district: string;
  lat: number;
  lon: number;
  providers: UtilityProviders;
}

export interface HourlyForecastItem {
  time: string;
  temp: number;
  weatherCode: number;
}

export interface DailyForecastItem {
  date: string;
  dayLabel: string;
  tempMin: number;
  tempMax: number;
  weatherCode: number;
  precipitationProb: number;
}

export interface WeatherData {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  surfacePressure: number;
  uvIndex: number;
  weatherCode: number;
  isDay: boolean;
  sunrise: string;
  sunset: string;
  updatedAt: string;
  source: 'live' | 'cached';
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
}

export interface AirQualityData {
  aqi: number; // European AQI or US AQI (we use US AQI 0-500 for familiar standard)
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  updatedAt: string;
  source: 'live' | 'cached';
}

export interface OutageItem {
  id: string;
  regionId: string;
  utility: UtilityType;
  status: OutageStatus;
  district: string;
  neighborhoods: string[];
  reason: string;
  provider: string;
  startTime: string;
  estimatedEnd: string;
  createdAt?: string;
}

export interface OutageReportInput {
  utility: UtilityType;
  neighborhood: string;
  reason: string;
  estimatedEnd?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    neighborhood?: string;
    reason?: string;
  };
}
