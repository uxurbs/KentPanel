export type DashboardTab = 'all' | 'weather' | 'outages' | 'todos' | 'earthquake';

export interface DashboardTabMeta {
  id: DashboardTab;
  label: string;
  shortLabel: string;
}

export const DASHBOARD_TABS: readonly DashboardTabMeta[] = [
  { id: 'all', label: 'Tümü', shortLabel: 'Tümü' },
  { id: 'weather', label: 'Hava', shortLabel: 'Hava' },
  { id: 'outages', label: 'Kesintiler', shortLabel: 'Kesinti' },
  { id: 'todos', label: 'Yapılacaklar', shortLabel: 'Görevler' },
  { id: 'earthquake', label: 'Deprem', shortLabel: 'Deprem' },
] as const;

export function isValidDashboardTab(value: unknown): value is DashboardTab {
  return (
    value === 'all' ||
    value === 'weather' ||
    value === 'outages' ||
    value === 'todos' ||
    value === 'earthquake'
  );
}

export function getInitialDashboardTab(
  savedTab: string | null,
  viewportWidth: number
): DashboardTab {
  if (isValidDashboardTab(savedTab)) {
    return savedTab;
  }
  return viewportWidth < 768 ? 'weather' : 'all';
}

export interface VisibleSections {
  weather: boolean;
  outages: boolean;
  todos: boolean;
  earthquake: boolean;
  emergencyTools: boolean;
}

export function getSectionsForTab(tab: DashboardTab): VisibleSections {
  switch (tab) {
    case 'weather':
      return {
        weather: true,
        outages: false,
        todos: false,
        earthquake: false,
        emergencyTools: false,
      };
    case 'outages':
      return {
        weather: false,
        outages: true,
        todos: false,
        earthquake: false,
        emergencyTools: true,
      };
    case 'todos':
      return {
        weather: false,
        outages: false,
        todos: true,
        earthquake: false,
        emergencyTools: false,
      };
    case 'earthquake':
      return {
        weather: false,
        outages: false,
        todos: false,
        earthquake: true,
        emergencyTools: true,
      };
    case 'all':
    default:
      return {
        weather: true,
        outages: true,
        todos: true,
        earthquake: true,
        emergencyTools: true,
      };
  }
}
