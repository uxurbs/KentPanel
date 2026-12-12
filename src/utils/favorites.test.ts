import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESET_REGIONS } from '../data/regions';
import { isRegionFavorite, toggleFavoriteRegion } from './favorites';

test('toggleFavoriteRegion adds, removes, and caps favorite regions', () => {
  let list = toggleFavoriteRegion([], PRESET_REGIONS[0]);
  assert.equal(list.length, 1);
  assert.equal(isRegionFavorite(list, PRESET_REGIONS[0].id), true);

  // Toggling same region removes it
  list = toggleFavoriteRegion(list, PRESET_REGIONS[0]);
  assert.equal(list.length, 0);
  assert.equal(isRegionFavorite(list, PRESET_REGIONS[0].id), false);

  // Adding up to cap keeps newest 4
  for (let i = 0; i < 6; i += 1) {
    list = toggleFavoriteRegion(list, PRESET_REGIONS[i], 4);
  }
  assert.equal(list.length, 4);
  assert.equal(list[0].id, PRESET_REGIONS[5].id);
});
