import type { RegionOption } from '../types/environment';

export const MAX_FAVORITE_REGIONS = 4;

export function isRegionFavorite(
  favorites: RegionOption[],
  regionId: string
): boolean {
  return favorites.some((item) => item.id === regionId);
}

export function toggleFavoriteRegion(
  favorites: RegionOption[],
  region: RegionOption,
  maxCount = MAX_FAVORITE_REGIONS
): RegionOption[] {
  if (isRegionFavorite(favorites, region.id)) {
    return favorites.filter((item) => item.id !== region.id);
  }
  const next = [region, ...favorites];
  return next.slice(0, maxCount);
}
