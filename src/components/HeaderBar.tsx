import { useLanguage } from '../contexts/LanguageContext';

export type AppPage = 'general' | 'settings';

interface HeaderBarProps {
  activePage: AppPage;
  onChangePage: (page: AppPage) => void;
  onOpenReportModal: () => void;
}

export function HeaderBar({
  activePage,
  onChangePage,
  onOpenReportModal,
}: HeaderBarProps) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-2.5 sm:gap-8">
        <button
          type="button"
          onClick={() => onChangePage('general')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          KentPanel
        </button>

        <nav
          aria-label={t.nav.general}
          className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium"
        >
          <button
            type="button"
            data-testid="nav-general-btn"
            aria-current={activePage === 'general' ? 'page' : undefined}
            onClick={() => onChangePage('general')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'general'
                ? 'border-slate-900 dark:border-sky-400 text-slate-900 dark:text-slate-100 font-semibold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {t.nav.general}
          </button>
          <button
            type="button"
            data-testid="nav-settings-btn"
            aria-current={activePage === 'settings' ? 'page' : undefined}
            onClick={() => onChangePage('settings')}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'settings'
                ? 'border-slate-900 dark:border-sky-400 text-slate-900 dark:text-slate-100 font-semibold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {t.nav.settings}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenReportModal}
            className="h-8 sm:h-9 px-2.5 sm:px-4 text-[11px] sm:text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            {t.nav.reportOutage}
          </button>
        </div>
      </div>
    </header>
  );
}
