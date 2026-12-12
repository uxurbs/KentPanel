import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Bell, LocateFixed, MapPin, RefreshCw, Star, X } from 'lucide-react';
import { AqiCard } from './components/AqiCard';
import { EmergencyToolsBar } from './components/EmergencyToolsBar';
import { HeaderBar, type AppPage } from './components/HeaderBar';
import { MobileBottomNav, SectionTabBar } from './components/SectionTabs';
import { WeatherCard } from './components/WeatherCard';

const EarthquakePanel = lazy(() =>
  import('./components/EarthquakePanel').then((m) => ({ default: m.EarthquakePanel }))
);
const OutagesPanel = lazy(() =>
  import('./components/OutagesPanel').then((m) => ({ default: m.OutagesPanel }))
);
const TodoPanel = lazy(() =>
  import('./components/TodoPanel').then((m) => ({ default: m.TodoPanel }))
);
const SettingsPanel = lazy(() =>
  import('./components/SettingsPanel').then((m) => ({ default: m.SettingsPanel }))
);
const LocationModal = lazy(() =>
  import('./components/LocationModal').then((m) => ({ default: m.LocationModal }))
);
const ReportOutageModal = lazy(() =>
  import('./components/ReportOutageModal').then((m) => ({
    default: m.ReportOutageModal,
  }))
);
import { PRESET_REGIONS, SEED_OUTAGES, resolveProvidersForCity } from './data/regions';
import { fetchTurkeyEarthquakes } from './services/earthquakeService';
import {
  fetchAirQualityForRegion,
  fetchWeatherForRegion,
} from './services/weatherService';
import type {
  AirQualityData,
  OutageItem,
  OutageReportInput,
  OutageStatus,
  RegionOption,
  UtilityType,
  WeatherData,
} from './types/environment';
import { classifyAqi } from './utils/airQuality';
import type { EarthquakeEvent } from './utils/earthquake';
import { filterAndSortOutages, summarizeOutagesForRegion } from './utils/outages';
import {
  DEFAULT_SETTINGS,
  formatTemperature,
  getTemperatureSymbol,
  mergeStoredSettings,
  shouldTriggerScheduledNotification,
  type AppSettings,
} from './utils/settings';
import { summarizeTodos, type TodoItem } from './utils/todos';
import { isRegionFavorite, toggleFavoriteRegion } from './utils/favorites';
import {
  getInitialDashboardTab,
  getSectionsForTab,
  type DashboardTab,
} from './utils/navigation';
import {
  getEffectiveEarthquakeIntervalMs,
  resolvePowerSaverActive,
} from './utils/power';
import {
  getUnifiedCurrentPosition,
  getUnifiedNotificationPermission,
  requestUnifiedNotificationPermission,
  sendUrgentOrSummaryNotification,
  syncNativeDailyNotificationSchedule,
} from './utils/nativeBridge';
import { LanguageProvider } from './contexts/LanguageContext';
import { getLocaleCode, getTranslations } from './utils/i18n';

const STORAGE_REGION_KEY = 'kentpanel:region';
const STORAGE_FAVORITES_KEY = 'kentpanel:favorites';
const STORAGE_REPORTS_KEY = 'kentpanel:user_outages';
const STORAGE_TODOS_KEY = 'kentpanel:todos';
const STORAGE_SETTINGS_KEY = 'kentpanel:settings';
const STORAGE_LAST_NOTIF_DATE_KEY = 'kentpanel:last_notif_date';
const STORAGE_ACTIVE_TAB_KEY = 'kentpanel:active_tab';

function loadSavedTab(): DashboardTab {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_ACTIVE_TAB_KEY);
  } catch {
    // Ignore storage error
  }
  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
  return getInitialDashboardTab(saved, width);
}

function loadSavedFavorites(): RegionOption[] {
  try {
    const raw = localStorage.getItem(STORAGE_FAVORITES_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw) as RegionOption[];
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.lat === 'number' &&
            typeof item.lon === 'number'
        );
      }
    }
  } catch {
    // Ignore invalid storage
  }
  return [PRESET_REGIONS[0]];
}

function loadSavedRegion(): RegionOption {
  try {
    const raw = localStorage.getItem(STORAGE_REGION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as RegionOption;
      if (parsed && typeof parsed.lat === 'number' && typeof parsed.lon === 'number') {
        return parsed;
      }
    }
  } catch {
    // Ignore invalid storage
  }
  return PRESET_REGIONS[0];
}

function loadSavedReports(): OutageItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_REPORTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as OutageItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return [];
}

function loadSavedTodos(): TodoItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_TODOS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TodoItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return [];
}

function loadSavedSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (raw) {
      return mergeStoredSettings(JSON.parse(raw));
    }
    const legacyTheme = localStorage.getItem('kentpanel:theme');
    if (legacyTheme === 'dark' || legacyTheme === 'light') {
      return { ...DEFAULT_SETTINGS, theme: legacyTheme };
    }
  } catch {
    // Ignore invalid storage
  }
  return { ...DEFAULT_SETTINGS };
}

function findNearestPresetRegion(lat: number, lon: number): RegionOption {
  let closest = PRESET_REGIONS[0];
  let minDistance = Number.POSITIVE_INFINITY;

  for (const candidate of PRESET_REGIONS) {
    const dLat = candidate.lat - lat;
    const dLon = candidate.lon - lon;
    const dist = dLat * dLat + dLon * dLon;
    if (dist < minDistance) {
      minDistance = dist;
      closest = candidate;
    }
  }

  if (minDistance < 0.08) {
    return closest;
  }

  return {
    id: `gps-${lat.toFixed(2)}-${lon.toFixed(2)}`,
    city: 'Konumum',
    district: `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
    lat,
    lon,
    providers: resolveProvidersForCity(closest.city),
  };
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('general');
  const [activeTab, setActiveTab] = useState<DashboardTab>(() => loadSavedTab());
  const [region, setRegion] = useState<RegionOption>(() => loadSavedRegion());
  const [favoriteRegions, setFavoriteRegions] = useState<RegionOption[]>(() =>
    loadSavedFavorites()
  );
  const [userOutages, setUserOutages] = useState<OutageItem[]>(() => loadSavedReports());
  const [todos, setTodos] = useState<TodoItem[]>(() => loadSavedTodos());
  const [settings, setSettings] = useState<AppSettings>(() => loadSavedSettings());

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [loadingEnv, setLoadingEnv] = useState<boolean>(true);

  const [earthquakes, setEarthquakes] = useState<EarthquakeEvent[]>([]);
  const [quakeSource, setQuakeSource] = useState<'live' | 'cached'>('live');
  const [quakeUpdatedAt, setQuakeUpdatedAt] = useState<string>('--:--');
  const [loadingQuakes, setLoadingQuakes] = useState<boolean>(true);

  const [locating, setLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const [utilityFilter, setUtilityFilter] = useState<UtilityType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<OutageStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [locationModalOpen, setLocationModalOpen] = useState<boolean>(false);
  const [reportModalOpen, setReportModalOpen] = useState<boolean>(false);

  const [notificationPermission, setNotificationPermission] = useState<
    NotificationPermission | 'unsupported'
  >('default');

  useEffect(() => {
    void getUnifiedNotificationPermission().then(setNotificationPermission);
  }, []);

  const [notificationBanner, setNotificationBanner] = useState<string | null>(null);
  const [quakeSensorArmed, setQuakeSensorArmed] = useState<boolean>(false);
  const [isPageHidden, setIsPageHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [lowBattery, setLowBattery] = useState<boolean>(false);
  const [saveData, setSaveData] = useState<boolean>(() => {
    if (typeof navigator === 'undefined') return false;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    return Boolean(conn?.saveData);
  });

  const lastQuakeFetchRef = useRef<number>(0);

  const powerSaverActive = useMemo(
    () =>
      resolvePowerSaverActive(
        settings.powerSaverMode,
        isMobileViewport,
        lowBattery,
        saveData
      ),
    [settings.powerSaverMode, isMobileViewport, lowBattery, saveData]
  );

  const t = useMemo(() => getTranslations(settings.language), [settings.language]);
  const localeCode = useMemo(
    () => getLocaleCode(settings.language),
    [settings.language]
  );

  // Sync data-power-saver & document language attribute
  useEffect(() => {
    document.documentElement.dataset.powerSaver = powerSaverActive ? 'true' : 'false';
  }, [powerSaverActive]);

  useEffect(() => {
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  useEffect(() => {
    const onVisibility = () => {
      setIsPageHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibility);

    const mq = window.matchMedia('(max-width: 767px)');
    const onViewport = () => setIsMobileViewport(mq.matches);
    onViewport();
    mq.addEventListener('change', onViewport);

    const conn = (
      navigator as unknown as {
        connection?: {
          saveData?: boolean;
          addEventListener?: (t: string, cb: () => void) => void;
          removeEventListener?: (t: string, cb: () => void) => void;
        };
      }
    ).connection;
    const onConnChange = () => setSaveData(Boolean(conn?.saveData));
    conn?.addEventListener?.('change', onConnChange);

    let batteryRef: {
      level: number;
      charging: boolean;
      addEventListener: (t: string, cb: () => void) => void;
      removeEventListener: (t: string, cb: () => void) => void;
    } | null = null;
    const onBatteryChange = () => {
      if (batteryRef) {
        setLowBattery(!batteryRef.charging && batteryRef.level <= 0.25);
      }
    };

    const navWithBattery = navigator as unknown as {
      getBattery?: () => Promise<{
        level: number;
        charging: boolean;
        addEventListener: (t: string, cb: () => void) => void;
        removeEventListener: (t: string, cb: () => void) => void;
      }>;
    };
    if (typeof navWithBattery.getBattery === 'function') {
      void navWithBattery
        .getBattery()
        .then((bat) => {
          batteryRef = bat;
          onBatteryChange();
          bat.addEventListener('levelchange', onBatteryChange);
          bat.addEventListener('chargingchange', onBatteryChange);
        })
        .catch(() => {
          // Ignore Battery API restrictions
        });
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      mq.removeEventListener('change', onViewport);
      conn?.removeEventListener?.('change', onConnChange);
      if (batteryRef) {
        batteryRef.removeEventListener('levelchange', onBatteryChange);
        batteryRef.removeEventListener('chargingchange', onBatteryChange);
      }
    };
  }, []);

  // Apply light / dark / system theme
  useEffect(() => {
    const applyTheme = () => {
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark =
        settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();

    if (settings.theme === 'system' && typeof window !== 'undefined') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', applyTheme);
      return () => mq.removeEventListener('change', applyTheme);
    }
  }, [settings.theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage error
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REGION_KEY, JSON.stringify(region));
    } catch {
      // Ignore storage error
    }
  }, [region]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(favoriteRegions));
    } catch {
      // Ignore storage error
    }
  }, [favoriteRegions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACTIVE_TAB_KEY, activeTab);
    } catch {
      // Ignore storage error
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(userOutages));
    } catch {
      // Ignore storage error
    }
  }, [userOutages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TODOS_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage error
    }
  }, [todos]);

  const loadEnvironmentalData = useCallback(
    async (targetRegion: RegionOption, forceRefresh = false) => {
      setLoadingEnv(true);
      const [w, a] = await Promise.all([
        fetchWeatherForRegion(targetRegion, forceRefresh),
        fetchAirQualityForRegion(targetRegion, forceRefresh),
      ]);
      setWeather(w);
      setAirQuality(a);
      setLoadingEnv(false);
    },
    []
  );

  const loadEarthquakeData = useCallback(async () => {
    setLoadingQuakes(true);
    const res = await fetchTurkeyEarthquakes();
    lastQuakeFetchRef.current = Date.now();
    setEarthquakes(res.events);
    setQuakeSource(res.sourceLabel);
    setQuakeUpdatedAt(res.updatedAt);
    setLoadingQuakes(false);
  }, []);

  const handleIncomingLiveQuake = useCallback((liveEvent: EarthquakeEvent) => {
    setEarthquakes((prev) => {
      const filtered = prev.filter((item) => item.id !== liveEvent.id);
      return [liveEvent, ...filtered].slice(0, 12);
    });
    setQuakeSource('live');
    setQuakeUpdatedAt(
      new Date().toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    );
  }, []);

  useEffect(() => {
    void loadEnvironmentalData(region, false);
  }, [region, loadEnvironmentalData]);

  const todoSummary = useMemo(() => summarizeTodos(todos), [todos]);
  const visibleSections = useMemo(() => getSectionsForTab(activeTab), [activeTab]);
  const isQuakeViewVisible = activePage === 'general' && visibleSections.earthquake;

  const effectiveQuakeIntervalMs = useMemo(
    () =>
      getEffectiveEarthquakeIntervalMs(
        settings.earthquakeRefreshSeconds,
        powerSaverActive,
        quakeSensorArmed,
        isQuakeViewVisible
      ),
    [
      settings.earthquakeRefreshSeconds,
      powerSaverActive,
      quakeSensorArmed,
      isQuakeViewVisible,
    ]
  );

  // Battery-optimized seismic polling: pauses when page hidden AND sleeps on non-quake tabs unless sensor armed
  useEffect(() => {
    if (isPageHidden || effectiveQuakeIntervalMs === null) {
      return;
    }

    const age = Date.now() - lastQuakeFetchRef.current;
    if (lastQuakeFetchRef.current === 0 || age >= effectiveQuakeIntervalMs) {
      void loadEarthquakeData();
    }

    const timer = window.setInterval(() => {
      void loadEarthquakeData();
    }, effectiveQuakeIntervalMs);

    return () => window.clearInterval(timer);
  }, [isPageHidden, effectiveQuakeIntervalMs, loadEarthquakeData]);

  const allOutages = useMemo(() => [...userOutages, ...SEED_OUTAGES], [userOutages]);

  const filteredOutages = useMemo(
    () =>
      filterAndSortOutages(allOutages, {
        regionId: region.id,
        utility: utilityFilter,
        status: statusFilter,
        query: searchQuery,
      }),
    [allOutages, region.id, utilityFilter, statusFilter, searchQuery]
  );

  const outageSummary = useMemo(
    () => summarizeOutagesForRegion(allOutages, region.id),
    [allOutages, region.id]
  );

  const buildDailySummaryText = useCallback(() => {
    const symbol = getTemperatureSymbol(settings.tempUnit);
    const tempText = weather
      ? `${formatTemperature(weather.temperature, settings.tempUnit)}${symbol}`
      : '--';
    const aqiLevel = airQuality ? classifyAqi(airQuality.aqi).level : null;
    const aqiText =
      airQuality && aqiLevel
        ? `${airQuality.aqi} AQI (${t.aqi.levels[aqiLevel].label})`
        : '--';
    return `${region.city} · ${region.district}: ${t.tabs.weather} ${tempText}, AQI ${aqiText}, ${outageSummary.activeCount} ${t.outages.activeWord}.`;
  }, [weather, airQuality, region, outageSummary.activeCount, settings.tempUnit, t]);

  const dispatchDailyNotification = useCallback(
    (isTest = false) => {
      const body = buildDailySummaryText();
      const title = isTest
        ? `KentPanel · ${t.settings.sendTestNotif}`
        : `KentPanel · ${settings.notificationTime}`;

      setNotificationBanner(`${title} — ${body}`);

      void sendUrgentOrSummaryNotification({
        title,
        body,
        urgent: false,
      });
    },
    [buildDailySummaryText, settings.notificationTime, t.settings.sendTestNotif]
  );

  // Sync native Android daily local notification schedule when preferences or summary update
  useEffect(() => {
    void syncNativeDailyNotificationSchedule({
      enabled: settings.dailyNotificationEnabled,
      timeHHMM: settings.notificationTime,
      title: `KentPanel · ${settings.notificationTime}`,
      body: buildDailySummaryText(),
    });
  }, [
    settings.dailyNotificationEnabled,
    settings.notificationTime,
    buildDailySummaryText,
  ]);

  // Check scheduled daily notification every 60s only when enabled & page visible
  useEffect(() => {
    if (!settings.dailyNotificationEnabled || isPageHidden) {
      return;
    }

    const checkSchedule = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;
      const todayKey = now.toISOString().slice(0, 10);

      let lastNotifiedDate: string | null = null;
      try {
        lastNotifiedDate = localStorage.getItem(STORAGE_LAST_NOTIF_DATE_KEY);
      } catch {
        // Ignore storage error
      }

      if (
        shouldTriggerScheduledNotification(
          settings,
          currentHHMM,
          todayKey,
          lastNotifiedDate
        )
      ) {
        try {
          localStorage.setItem(STORAGE_LAST_NOTIF_DATE_KEY, todayKey);
        } catch {
          // Ignore storage error
        }
        dispatchDailyNotification(false);
      }
    };

    checkSchedule();
    const timer = window.setInterval(checkSchedule, 60000);
    return () => window.clearInterval(timer);
  }, [settings, isPageHidden, dispatchDailyNotification]);

  const handleRequestNotificationPermission = async () => {
    const res = await requestUnifiedNotificationPermission();
    setNotificationPermission(res);
  };

  const handleSelectRegion = (next: RegionOption) => {
    setRegion(next);
    setUtilityFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setLocationError(null);
  };

  const handleToggleFavoriteRegion = () => {
    setFavoriteRegions((prev) => toggleFavoriteRegion(prev, region));
  };

  const handleSelectTab = (nextTab: DashboardTab) => {
    setActivePage('general');
    setActiveTab(nextTab);
    if (typeof window !== 'undefined' && window.scrollY > 80) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDetectLocation = () => {
    setLocating(true);
    setLocationError(null);
    void getUnifiedCurrentPosition()
      .then((coords) => {
        const nearest = findNearestPresetRegion(coords.lat, coords.lon);
        handleSelectRegion(nearest);
        setLocating(false);
        setLocationModalOpen(false);
      })
      .catch(() => {
        setLocationError(t.toolbar.locationErrorMsg);
        setLocating(false);
      });
  };

  const handleAddOutageReport = (input: OutageReportInput) => {
    const now = new Date();
    const startTime = now.toLocaleTimeString(localeCode, {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newItem: OutageItem = {
      id: `user-${Date.now()}`,
      regionId: region.id,
      utility: input.utility,
      status: 'user_reported',
      district: region.district,
      neighborhoods: [input.neighborhood],
      reason: input.reason,
      provider: region.providers[input.utility].name,
      startTime,
      estimatedEnd: input.estimatedEnd || 'Belirsiz',
      createdAt: now.toISOString(),
    };

    setUserOutages((prev) => [newItem, ...prev]);
  };

  const handleDeleteUserOutage = (id: string) => {
    setUserOutages((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddTodo = (text: string) => {
    const next: TodoItem = {
      id: `todo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [next, ...prev]);
  };

  const handleAddTodoTemplates = (texts: string[]) => {
    const now = Date.now();
    const items: TodoItem[] = texts.map((text, idx) => ({
      id: `todo-${now}-${idx}`,
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }));
    setTodos((prev) => [...items, ...prev]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCompletedTodos = () => {
    setTodos((prev) => prev.filter((item) => !item.completed));
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleResetSettings = () => {
    setSettings({ ...DEFAULT_SETTINGS });
  };

  const handleClearLocalData = () => {
    setUserOutages([]);
    setTodos([]);
  };

  return (
    <LanguageProvider language={settings.language}>
    <div
      id="top"
      className="min-h-screen bg-[#F5F7FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col"
    >
      <HeaderBar
        activePage={activePage}
        onChangePage={setActivePage}
        onOpenReportModal={() => setReportModalOpen(true)}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-2.5 sm:py-5 space-y-2.5 sm:space-y-4">
        {notificationBanner && (
          <div
            role="status"
            data-testid="notification-preview-banner"
            className="bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Bell className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span className="text-slate-800 dark:text-slate-200 font-medium">
                {notificationBanner}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setNotificationBanner(null)}
              aria-label={t.toolbar.close}
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {activePage === 'general' ? (
          <>
            {/* Compact Workspace Toolbar */}
            <div className="space-y-2 sm:space-y-2.5">
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <button
                    type="button"
                    data-testid="location-picker-btn"
                    onClick={() => setLocationModalOpen(true)}
                    className="h-8 sm:h-9 px-2 sm:px-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap min-w-0"
                  >
                    <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {region.city} · {region.district}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-testid="favorite-toggle-btn"
                    aria-pressed={isRegionFavorite(favoriteRegions, region.id)}
                    aria-label={
                      isRegionFavorite(favoriteRegions, region.id)
                        ? t.toolbar.saved
                        : t.toolbar.save
                    }
                    title={
                      isRegionFavorite(favoriteRegions, region.id)
                        ? t.toolbar.saved
                        : t.toolbar.save
                    }
                    onClick={handleToggleFavoriteRegion}
                    className={`h-8 sm:h-9 px-2 sm:px-2.5 bg-white dark:bg-slate-900 border rounded-lg text-[11px] sm:text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isRegionFavorite(favoriteRegions, region.id)
                        ? 'border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${
                        isRegionFavorite(favoriteRegions, region.id) ? 'fill-current' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">
                      {isRegionFavorite(favoriteRegions, region.id) ? t.toolbar.saved : t.toolbar.save}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={locating}
                    className="h-8 sm:h-9 px-2 sm:px-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-[11px] sm:text-xs font-medium text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                  >
                    <LocateFixed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{locating ? t.modals.locating : t.toolbar.myLocation}</span>
                  </button>
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0">
                  <span className="hidden md:inline text-xs text-slate-500 dark:text-slate-400 tabular-nums mr-1">
                    {settings.dailyNotificationEnabled
                      ? `${t.toolbar.notifTime} ${settings.notificationTime}`
                      : `${t.settings.dailyNotifTitle}: ${t.settings.off}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      void loadEnvironmentalData(region, true);
                      void loadEarthquakeData();
                    }}
                    aria-label={t.toolbar.refresh}
                    className="h-8 w-8 sm:w-auto sm:h-9 sm:px-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors cursor-pointer shrink-0"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${loadingEnv || loadingQuakes ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">{t.toolbar.refresh}</span>
                  </button>
                </div>
              </div>

              {favoriteRegions.length > 0 && (
                <div
                  aria-label={t.toolbar.quickSwitch}
                  data-testid="favorite-regions-bar"
                  className="flex items-center gap-1.5 text-xs overflow-x-auto pb-0.5"
                >
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-1 shrink-0">
                    {t.toolbar.quickSwitch}
                  </span>
                  {favoriteRegions.map((fav) => {
                    const isCurrent = fav.id === region.id;
                    return (
                      <button
                        key={fav.id}
                        type="button"
                        data-testid={`favorite-region-btn-${fav.id}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        onClick={() => handleSelectRegion(fav)}
                        className={`h-7 px-2 sm:px-2.5 rounded-md border text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isCurrent
                            ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        {fav.city} · {fav.district}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tablet & Desktop Section Tabs */}
              <SectionTabBar
                activeTab={activeTab}
                activeOutageCount={outageSummary.activeCount}
                pendingTodoCount={todoSummary.remaining}
                onSelectTab={handleSelectTab}
              />
            </div>

            {locationError && (
              <p className="text-xs text-amber-700 dark:text-amber-400" role="status">
                {locationError}
              </p>
            )}

            {/* Row 1: Weather & Air Quality Index */}
            {visibleSections.weather && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
                <div className="md:col-span-1 lg:col-span-7 flex flex-col [&>section]:flex-1">
                  <WeatherCard
                    weather={weather}
                    loading={loadingEnv}
                    locationLabel={`${region.city} · ${region.district}`}
                    tempUnit={settings.tempUnit}
                  />
                </div>
                <div className="md:col-span-1 lg:col-span-5 flex flex-col [&>section]:flex-1">
                  <AqiCard
                    airQuality={airQuality}
                    loading={loadingEnv}
                    aqiAlertThreshold={settings.aqiAlertThreshold}
                  />
                </div>
              </div>
            )}

            {/* Row 2: Regional Outages + Separate To-Do List */}
            {visibleSections.outages && visibleSections.todos && (
              <Suspense fallback={null}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
                  <div className="md:col-span-1 lg:col-span-7 flex flex-col [&>section]:flex-1">
                    <OutagesPanel
                      region={region}
                      outages={filteredOutages}
                      summary={outageSummary}
                      utilityFilter={utilityFilter}
                      statusFilter={statusFilter}
                      searchQuery={searchQuery}
                      onUtilityFilterChange={setUtilityFilter}
                      onStatusFilterChange={setStatusFilter}
                      onSearchQueryChange={setSearchQuery}
                      onResetFilters={() => {
                        setUtilityFilter('all');
                        setStatusFilter('all');
                        setSearchQuery('');
                      }}
                      onDeleteUserOutage={handleDeleteUserOutage}
                      onOpenReportModal={() => setReportModalOpen(true)}
                    />
                  </div>
                  <div className="md:col-span-1 lg:col-span-5 flex flex-col [&>section]:flex-1">
                    <TodoPanel
                      todos={todos}
                      onAddTodo={handleAddTodo}
                      onAddTemplates={handleAddTodoTemplates}
                      onToggleTodo={handleToggleTodo}
                      onDeleteTodo={handleDeleteTodo}
                      onClearCompleted={handleClearCompletedTodos}
                    />
                  </div>
                </div>
              </Suspense>
            )}

            {visibleSections.outages && !visibleSections.todos && (
              <Suspense fallback={null}>
                <OutagesPanel
                  region={region}
                  outages={filteredOutages}
                  summary={outageSummary}
                  utilityFilter={utilityFilter}
                  statusFilter={statusFilter}
                  searchQuery={searchQuery}
                  onUtilityFilterChange={setUtilityFilter}
                  onStatusFilterChange={setStatusFilter}
                  onSearchQueryChange={setSearchQuery}
                  onResetFilters={() => {
                    setUtilityFilter('all');
                    setStatusFilter('all');
                    setSearchQuery('');
                  }}
                  onDeleteUserOutage={handleDeleteUserOutage}
                  onOpenReportModal={() => setReportModalOpen(true)}
                />
              </Suspense>
            )}

            {!visibleSections.outages && visibleSections.todos && (
              <Suspense fallback={null}>
                <TodoPanel
                  todos={todos}
                  onAddTodo={handleAddTodo}
                  onAddTemplates={handleAddTodoTemplates}
                  onToggleTodo={handleToggleTodo}
                  onDeleteTodo={handleDeleteTodo}
                  onClearCompleted={handleClearCompletedTodos}
                />
              </Suspense>
            )}

            {/* Row 3: Live Earthquake Tracking + Early Warning & Shake Sensor Alarm */}
            {visibleSections.earthquake && (
              <Suspense fallback={null}>
                <EarthquakePanel
                  region={region}
                  events={earthquakes}
                  loading={loadingQuakes}
                  sourceLabel={quakeSource}
                  updatedAt={quakeUpdatedAt}
                  defaultSensitivity={settings.defaultShakeSensitivity}
                  defaultMinMagnitude={settings.earthquakeMinMagnitude}
                  alarmSoundEnabled={settings.alarmSoundEnabled}
                  alarmVibrationEnabled={settings.alarmVibrationEnabled}
                  powerSaverActive={powerSaverActive}
                  onRefresh={loadEarthquakeData}
                  onSensorStateChange={setQuakeSensorArmed}
                  onIncomingLiveQuake={handleIncomingLiveQuake}
                  onNotificationPermissionChange={setNotificationPermission}
                />
              </Suspense>
            )}

            {/* Row 4: Emergency Hotlines, Rescue Whistle & Screen Torch */}
            {visibleSections.emergencyTools && <EmergencyToolsBar />}
          </>
        ) : (
          <Suspense fallback={null}>
            <SettingsPanel
              settings={settings}
              powerSaverActive={powerSaverActive}
              notificationPermission={notificationPermission}
              onUpdateSettings={handleUpdateSettings}
              onResetSettings={handleResetSettings}
              onClearLocalData={handleClearLocalData}
              onRequestNotificationPermission={handleRequestNotificationPermission}
              onSendTestNotification={() => dispatchDailyNotification(true)}
            />
          </Suspense>
        )}
      </main>

      <footer className="max-w-5xl w-full mx-auto px-3 sm:px-6 pt-2 pb-16 md:pb-4 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
        <span>{t.toolbar.footerLeft}</span>
        <span>{t.toolbar.footerRight}</span>
      </footer>

      <MobileBottomNav
        activeTab={activeTab}
        isGeneralPage={activePage === 'general'}
        activeOutageCount={outageSummary.activeCount}
        pendingTodoCount={todoSummary.remaining}
        onSelectTab={handleSelectTab}
      />

      {locationModalOpen && (
        <Suspense fallback={null}>
          <LocationModal
            open={locationModalOpen}
            currentRegion={region}
            onClose={() => setLocationModalOpen(false)}
            onSelectRegion={handleSelectRegion}
            onDetectLocation={handleDetectLocation}
            locating={locating}
          />
        </Suspense>
      )}

      {reportModalOpen && (
        <Suspense fallback={null}>
          <ReportOutageModal
            open={reportModalOpen}
            region={region}
            onClose={() => setReportModalOpen(false)}
            onSubmitReport={handleAddOutageReport}
          />
        </Suspense>
      )}
    </div>
    </LanguageProvider>
  );
}
