import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAndSortOutages,
  summarizeOutagesForRegion,
  validateOutageReport,
} from './outages';
import type { OutageItem } from '../types/environment';

const SAMPLE_OUTAGES: OutageItem[] = [
  {
    id: '1',
    regionId: 'ist-kadikoy',
    utility: 'water',
    status: 'planned',
    district: 'Kadıköy',
    neighborhoods: ['Fenerbahçe', 'Göztepe'],
    reason: 'Vana bakımı',
    provider: 'İSKİ',
    startTime: '22:00',
    estimatedEnd: '04:00',
  },
  {
    id: '2',
    regionId: 'ist-kadikoy',
    utility: 'electricity',
    status: 'active',
    district: 'Kadıköy',
    neighborhoods: ['Caferağa'],
    reason: 'Trafo arızası',
    provider: 'AYEDAŞ',
    startTime: '13:00',
    estimatedEnd: '17:00',
  },
  {
    id: '3',
    regionId: 'ist-kadikoy',
    utility: 'gas',
    status: 'user_reported',
    district: 'Kadıköy',
    neighborhoods: ['Moda'],
    reason: 'Basınç düşüklüğü bildirimi',
    provider: 'Vatandaş Bildirimi',
    startTime: '14:15',
    estimatedEnd: 'Bilinmiyor',
  },
  {
    id: '4',
    regionId: 'ank-cankaya',
    utility: 'electricity',
    status: 'active',
    district: 'Çankaya',
    neighborhoods: ['Bahçelievler'],
    reason: 'Hat bakımı',
    provider: 'Başkent EDAŞ',
    startTime: '11:00',
    estimatedEnd: '15:00',
  },
];

test('filterAndSortOutages filters by region, utility, query and sorts active first', () => {
  const allKadikoy = filterAndSortOutages(SAMPLE_OUTAGES, {
    regionId: 'ist-kadikoy',
    utility: 'all',
    status: 'all',
    query: '',
  });
  assert.equal(allKadikoy.length, 3);
  assert.equal(allKadikoy[0].id, '2'); // active first
  assert.equal(allKadikoy[1].id, '3'); // user_reported second
  assert.equal(allKadikoy[2].id, '1'); // planned third

  const waterOnly = filterAndSortOutages(SAMPLE_OUTAGES, {
    regionId: 'ist-kadikoy',
    utility: 'water',
    status: 'all',
    query: '',
  });
  assert.equal(waterOnly.length, 1);
  assert.equal(waterOnly[0].provider, 'İSKİ');

  const queryMatch = filterAndSortOutages(SAMPLE_OUTAGES, {
    regionId: 'ist-kadikoy',
    utility: 'all',
    status: 'all',
    query: 'caferağa',
  });
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, '2');
});

test('summarizeOutagesForRegion calculates totals accurately', () => {
  const summary = summarizeOutagesForRegion(SAMPLE_OUTAGES, 'ist-kadikoy');
  assert.equal(summary.total, 3);
  assert.equal(summary.activeCount, 2); // active + user_reported
  assert.equal(summary.plannedCount, 1);
  assert.deepEqual(summary.byUtility, {
    electricity: 1,
    gas: 1,
    water: 1,
  });
});

test('validateOutageReport rejects blank or too-short fields', () => {
  const invalid = validateOutageReport({
    utility: 'water',
    neighborhood: ' ',
    reason: 'yok',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.neighborhood);
  assert.ok(invalid.errors.reason);

  const valid = validateOutageReport({
    utility: 'electricity',
    neighborhood: 'Moda Caddesi',
    reason: 'Sokakta elektrik kesildi',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
