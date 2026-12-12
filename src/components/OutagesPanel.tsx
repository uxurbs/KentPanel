import {
  Droplet,
  ExternalLink,
  Flame,
  Search,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type {
  OutageItem,
  OutageStatus,
  RegionOption,
  UtilityType,
} from '../types/environment';
import { translateOutageStatus, translateOutageUtility } from '../utils/i18n';
import type { OutageSummary } from '../utils/outages';

interface OutagesPanelProps {
  region: RegionOption;
  outages: OutageItem[];
  summary: OutageSummary;
  utilityFilter: UtilityType | 'all';
  statusFilter: OutageStatus | 'all';
  searchQuery: string;
  onUtilityFilterChange: (value: UtilityType | 'all') => void;
  onStatusFilterChange: (value: OutageStatus | 'all') => void;
  onSearchQueryChange: (value: string) => void;
  onResetFilters: () => void;
  onDeleteUserOutage: (id: string) => void;
  onOpenReportModal: () => void;
}

export function UtilityTypeIcon({
  utility,
  className = 'w-4 h-4',
}: {
  utility: UtilityType;
  className?: string;
}) {
  switch (utility) {
    case 'electricity':
      return <Zap className={`${className} text-amber-600 dark:text-amber-400`} aria-hidden="true" />;
    case 'gas':
      return <Flame className={`${className} text-orange-600 dark:text-orange-400`} aria-hidden="true" />;
    case 'water':
      return <Droplet className={`${className} text-sky-600 dark:text-sky-400`} aria-hidden="true" />;
  }
}

export function OutagesPanel({
  region,
  outages,
  summary,
  utilityFilter,
  statusFilter,
  searchQuery,
  onUtilityFilterChange,
  onStatusFilterChange,
  onSearchQueryChange,
  onResetFilters,
  onDeleteUserOutage,
  onOpenReportModal,
}: OutagesPanelProps) {
  const { t } = useLanguage();
  const hasActiveFilters =
    utilityFilter !== 'all' || statusFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <section
      id="kesintiler"
      aria-label={t.outages.title}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
    >
      {/* Panel Header + Controls */}
      <div className="p-3.5 sm:p-5 border-b border-slate-100 dark:border-slate-800 space-y-2.5 sm:space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.outages.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {region.city} · {region.district} <span aria-hidden="true">/</span>{' '}
              <span data-testid="outage-summary-text">
                {summary.activeCount} {t.outages.activeWord}, {summary.plannedCount}{' '}
                {t.outages.plannedWord} {t.outages.recordsWord}
              </span>
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-64">
            <label htmlFor="outage-search" className="sr-only">
              {t.outages.searchPlaceholder}
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="outage-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder={t.outages.searchPlaceholder}
              className="w-full h-10 sm:h-9 pl-9 pr-8 text-sm sm:text-xs bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchQueryChange('')}
                aria-label={t.outages.clearFilters}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Segmented Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={t.modals.utilityType}
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto max-w-full"
          >
            {(
              [
                { key: 'all', label: `${t.outages.all} (${summary.total})` },
                {
                  key: 'electricity',
                  label: `${t.outages.electricity} (${summary.byUtility.electricity})`,
                },
                { key: 'gas', label: `${t.outages.gas} (${summary.byUtility.gas})` },
                { key: 'water', label: `${t.outages.water} (${summary.byUtility.water})` },
              ] as const
            ).map((tab) => {
              const active = utilityFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onUtilityFilterChange(tab.key)}
                  className={`px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={t.outages.title}
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
          >
            {(
              [
                { key: 'all', label: t.outages.all },
                { key: 'active', label: t.outages.active },
                { key: 'planned', label: t.outages.planned },
              ] as const
            ).map((st) => {
              const active = statusFilter === st.key;
              return (
                <button
                  key={st.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onStatusFilterChange(st.key)}
                  className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Outage List Rows (Hairline separated) */}
      {outages.length === 0 ? (
        <div className="px-5 py-10 text-center space-y-3" data-testid="outages-empty-state">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {hasActiveFilters
              ? t.outages.emptyFiltered
              : `${region.district} ${t.outages.emptyRegion}`}
          </p>
          <div className="pt-1 flex items-center justify-center gap-3">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="px-4 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                {t.outages.clearFilters}
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenReportModal}
                className="px-4 py-2 text-xs font-medium text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg transition-colors cursor-pointer"
              >
                {t.nav.reportOutage}
              </button>
            )}
          </div>
        </div>
      ) : (
        <ul
          data-testid="outage-list"
          className="divide-y divide-slate-100 dark:divide-slate-800"
        >
          {outages.map((item) => {
            const statusTextClass =
              item.status === 'active'
                ? 'text-red-700 dark:text-red-400'
                : item.status === 'user_reported'
                  ? 'text-sky-700 dark:text-sky-400'
                  : 'text-amber-700 dark:text-amber-400';

            return (
              <li
                key={item.id}
                data-testid="outage-row"
                className="px-3.5 sm:px-5 py-2.5 sm:py-3.5 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 shrink-0">
                    <UtilityTypeIcon utility={item.utility} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {translateOutageUtility(item.utility, t)}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className={`font-semibold ${statusTextClass}`}>
                        {translateOutageStatus(item.status, t)}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {item.provider}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.neighborhoods.join(', ')}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {item.reason}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pl-7 sm:pl-0">
                  <div className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums whitespace-nowrap">
                    {item.startTime} – {item.estimatedEnd}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.outages.estEnd}
                    </span>
                    {item.status === 'user_reported' && (
                      <button
                        type="button"
                        onClick={() => onDeleteUserOutage(item.id)}
                        aria-label={item.neighborhoods.join(', ')}
                        className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Official Regional Utility Providers Strip */}
      <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-slate-50/70 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
        <span className="text-slate-500 dark:text-slate-400">
          {t.outages.officialChannels}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={region.providers.electricity.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <span>{t.outages.electricity}: {region.providers.electricity.name}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={region.providers.gas.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <span>{t.outages.gas}: {region.providers.gas.name}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={region.providers.water.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <span>{t.outages.water}: {region.providers.water.name}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
