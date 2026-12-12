import { Activity, CheckSquare, CloudSun, LayoutGrid, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { TranslationPack } from '../utils/i18n';
import { DASHBOARD_TABS, type DashboardTab } from '../utils/navigation';

interface SectionTabsProps {
  activeTab: DashboardTab;
  isGeneralPage: boolean;
  activeOutageCount: number;
  pendingTodoCount: number;
  onSelectTab: (tab: DashboardTab) => void;
}

function getTabIcon(tab: DashboardTab) {
  switch (tab) {
    case 'all':
      return LayoutGrid;
    case 'weather':
      return CloudSun;
    case 'outages':
      return Zap;
    case 'todos':
      return CheckSquare;
    case 'earthquake':
      return Activity;
  }
}

function getTranslatedTabLabel(
  tabId: DashboardTab,
  short: boolean,
  t: TranslationPack
): string {
  switch (tabId) {
    case 'all':
      return short ? t.tabs.shortAll : t.tabs.all;
    case 'weather':
      return short ? t.tabs.shortWeather : t.tabs.weather;
    case 'outages':
      return short ? t.tabs.shortOutages : t.tabs.outages;
    case 'todos':
      return short ? t.tabs.shortTodos : t.tabs.todos;
    case 'earthquake':
      return short ? t.tabs.shortEarthquake : t.tabs.earthquake;
  }
}

export function SectionTabBar({
  activeTab,
  activeOutageCount,
  pendingTodoCount,
  onSelectTab,
}: Omit<SectionTabsProps, 'isGeneralPage'>) {
  const { t } = useLanguage();

  return (
    <div
      role="tablist"
      aria-label={t.tabs.all}
      data-testid="desktop-section-tabs"
      className="hidden md:flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto"
    >
      {DASHBOARD_TABS.map((tab) => {
        const Icon = getTabIcon(tab.id);
        const active = activeTab === tab.id;
        const count =
          tab.id === 'outages'
            ? activeOutageCount
            : tab.id === 'todos'
              ? pendingTodoCount
              : 0;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-testid={`desktop-tab-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={`flex-1 min-w-[110px] h-9 px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? 'bg-slate-900 text-white dark:bg-sky-600 dark:text-white font-semibold'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{getTranslatedTabLabel(tab.id, false, t)}</span>
            {count > 0 && (
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  active ? 'text-white/85' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                ({count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const MOBILE_TAB_ORDER: DashboardTab[] = [
  'weather',
  'outages',
  'todos',
  'earthquake',
  'all',
];

export function MobileBottomNav({
  activeTab,
  isGeneralPage,
  activeOutageCount,
  pendingTodoCount,
  onSelectTab,
}: SectionTabsProps) {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t.tabs.all}
      data-testid="mobile-bottom-nav"
      className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5">
        {MOBILE_TAB_ORDER.map((tabId) => {
          const Icon = getTabIcon(tabId);
          const active = isGeneralPage && activeTab === tabId;
          const count =
            tabId === 'outages'
              ? activeOutageCount
              : tabId === 'todos'
                ? pendingTodoCount
                : 0;

          return (
            <button
              key={tabId}
              type="button"
              data-testid={`mobile-tab-${tabId}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelectTab(tabId)}
              className={`min-h-[50px] px-1 py-1.5 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                active
                  ? 'text-sky-600 dark:text-sky-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {count > 0 && (
                  <span
                    className={`ml-1 font-mono text-[10px] font-bold tabular-nums leading-none ${
                      tabId === 'outages'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-sky-600 dark:text-sky-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </div>
              <span className="text-[10px] leading-none truncate max-w-full">
                {getTranslatedTabLabel(tabId, true, t)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
