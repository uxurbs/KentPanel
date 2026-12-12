import { useEffect, useState } from 'react';
import { LocateFixed, MapPin, Search, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PRESET_REGIONS } from '../data/regions';
import { searchTurkishLocations } from '../services/weatherService';
import type { RegionOption } from '../types/environment';

interface LocationModalProps {
  open: boolean;
  currentRegion: RegionOption;
  onClose: () => void;
  onSelectRegion: (region: RegionOption) => void;
  onDetectLocation: () => void;
  locating: boolean;
}

export function LocationModal({
  open,
  currentRegion,
  onClose,
  onSelectRegion,
  onDetectLocation,
  locating,
}: LocationModalProps) {
  const { t, localeCode } = useLanguage();
  const [query, setQuery] = useState('');
  const [remoteResults, setRemoteResults] = useState<RegionOption[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setRemoteResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      const found = await searchTurkishLocations(trimmed);
      setRemoteResults(found);
      setSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  const normalized = query.trim().toLocaleLowerCase(localeCode);
  const filteredPresets = PRESET_REGIONS.filter((r) => {
    if (!normalized) return true;
    return `${r.city} ${r.district}`.toLocaleLowerCase(localeCode).includes(normalized);
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
    >
      <div className="w-full max-w-md max-h-[88vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-xl shadow-lg">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2
            id="location-modal-title"
            className="font-display text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            {t.modals.locationTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.toolbar.close}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <label htmlFor="region-search-input" className="sr-only">
                {t.modals.locationPlaceholder}
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="region-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.modals.locationPlaceholder}
                className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
              />
            </div>
            <button
              type="button"
              onClick={onDetectLocation}
              disabled={locating}
              className="h-10 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
            >
              <LocateFixed className="w-4 h-4" aria-hidden="true" />
              <span>{locating ? t.modals.locating : t.toolbar.myLocation}</span>
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-lg">
            {filteredPresets.map((item) => {
              const selected = item.id === currentRegion.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectRegion(item);
                    onClose();
                  }}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between text-sm transition-colors cursor-pointer ${
                    selected
                      ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 font-semibold'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <span>
                      {item.city} · {item.district}
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {selected ? t.modals.selected : item.providers.electricity.name}
                  </span>
                </button>
              );
            })}

            {searching && (
              <div className="px-4 py-3 text-xs text-slate-500">{t.modals.searchingOther}</div>
            )}

            {remoteResults.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectRegion(item);
                  onClose();
                }}
                className="w-full px-4 py-2.5 text-left flex items-center justify-between text-sm hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>
                    {item.city} · {item.district}
                  </span>
                </span>
                <span className="text-[11px] text-slate-500">{t.tabs.weather} & AQI</span>
              </button>
            ))}

            {filteredPresets.length === 0 && !searching && remoteResults.length === 0 && (
              <div className="px-4 py-6 text-center text-xs text-slate-500">
                {t.modals.noLocationMatch}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
