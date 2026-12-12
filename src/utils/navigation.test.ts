import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getInitialDashboardTab,
  getSectionsForTab,
  isValidDashboardTab,
} from './navigation';

test('getInitialDashboardTab picks weather on narrow mobile viewports and all on tablet/desktop', () => {
  assert.equal(getInitialDashboardTab(null, 390), 'weather');
  assert.equal(getInitialDashboardTab(null, 767), 'weather');
  assert.equal(getInitialDashboardTab(null, 768), 'all');
  assert.equal(getInitialDashboardTab(null, 1440), 'all');
  assert.equal(getInitialDashboardTab('earthquake', 390), 'earthquake');
  assert.equal(getInitialDashboardTab('invalid', 1200), 'all');
});

test('isValidDashboardTab validates allowed tab identifiers', () => {
  assert.equal(isValidDashboardTab('weather'), true);
  assert.equal(isValidDashboardTab('todos'), true);
  assert.equal(isValidDashboardTab('settings'), false);
  assert.equal(isValidDashboardTab(null), false);
});

test('getSectionsForTab isolates requested modules and keeps emergency tools with outages/earthquake', () => {
  assert.deepEqual(getSectionsForTab('weather'), {
    weather: true,
    outages: false,
    todos: false,
    earthquake: false,
    emergencyTools: false,
  });

  assert.deepEqual(getSectionsForTab('outages'), {
    weather: false,
    outages: true,
    todos: false,
    earthquake: false,
    emergencyTools: true,
  });

  assert.deepEqual(getSectionsForTab('todos'), {
    weather: false,
    outages: false,
    todos: true,
    earthquake: false,
    emergencyTools: false,
  });

  assert.deepEqual(getSectionsForTab('earthquake'), {
    weather: false,
    outages: false,
    todos: false,
    earthquake: true,
    emergencyTools: true,
  });
});
