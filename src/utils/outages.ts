import type {
  OutageItem,
  OutageReportInput,
  OutageStatus,
  UtilityType,
  ValidationResult,
} from '../types/environment';

export interface OutageFilterOptions {
  regionId: string;
  utility: UtilityType | 'all';
  status: OutageStatus | 'all';
  query: string;
}

export interface OutageSummary {
  total: number;
  activeCount: number;
  plannedCount: number;
  byUtility: Record<UtilityType, number>;
}

const STATUS_PRIORITY: Record<OutageStatus, number> = {
  active: 0,
  user_reported: 1,
  planned: 2,
};

export function filterAndSortOutages(
  items: OutageItem[],
  options: OutageFilterOptions
): OutageItem[] {
  const normalizedQuery = options.query.trim().toLocaleLowerCase('tr-TR');

  return items
    .filter((item) => {
      if (item.regionId !== options.regionId) return false;
      if (options.utility !== 'all' && item.utility !== options.utility) return false;
      if (options.status !== 'all') {
        if (options.status === 'active') {
          if (item.status !== 'active' && item.status !== 'user_reported') return false;
        } else if (item.status !== options.status) {
          return false;
        }
      }
      if (normalizedQuery.length > 0) {
        const haystack = [
          item.district,
          ...item.neighborhoods,
          item.reason,
          item.provider,
        ]
          .join(' ')
          .toLocaleLowerCase('tr-TR');
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    })
    .sort((a, b) => STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status]);
}

export function summarizeOutagesForRegion(
  items: OutageItem[],
  regionId: string
): OutageSummary {
  const regional = items.filter((item) => item.regionId === regionId);
  const byUtility: Record<UtilityType, number> = {
    electricity: 0,
    gas: 0,
    water: 0,
  };
  let activeCount = 0;
  let plannedCount = 0;

  for (const item of regional) {
    byUtility[item.utility] += 1;
    if (item.status === 'active' || item.status === 'user_reported') {
      activeCount += 1;
    } else {
      plannedCount += 1;
    }
  }

  return {
    total: regional.length,
    activeCount,
    plannedCount,
    byUtility,
  };
}

export function validateOutageReport(input: OutageReportInput): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const neighborhood = input.neighborhood.trim();
  const reason = input.reason.trim();

  if (neighborhood.length < 2) {
    errors.neighborhood = 'En az 2 karakterli mahalle veya sokak adı girin.';
  }
  if (reason.length < 5) {
    errors.reason = 'Kesinti detayını en az 5 karakter olarak açıklayın.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getUtilityLabel(utility: UtilityType): string {
  switch (utility) {
    case 'electricity':
      return 'Elektrik';
    case 'gas':
      return 'Doğalgaz';
    case 'water':
      return 'Su';
  }
}

export function getStatusLabel(status: OutageStatus): string {
  switch (status) {
    case 'active':
      return 'Aktif Kesinti';
    case 'planned':
      return 'Planlı Bakım';
    case 'user_reported':
      return 'Vatandaş Bildirimi';
  }
}
