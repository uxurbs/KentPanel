import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  LANGUAGE_OPTIONS,
  getLocaleCode,
  getTranslations,
  translateMagnitudeSeverity,
  translateOutageStatus,
  translateOutageUtility,
} from './i18n.ts';
import { SUPPORTED_LANGUAGES } from './settings.ts';

function collectStringLeaves(obj: unknown, path = ''): Array<[string, string]> {
  if (typeof obj === 'string') {
    return [[path, obj]];
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectStringLeaves(v, path ? `${path}.${k}` : k)
    );
  }
  return [];
}

describe('i18n dictionary & helpers', () => {
  it('covers Turkish, English, Azerbaijani, and Turkic states languages', () => {
    const codes = LANGUAGE_OPTIONS.map((o) => o.code);
    assert.deepEqual(codes, [...SUPPORTED_LANGUAGES]);
    assert.ok(codes.includes('tr'));
    assert.ok(codes.includes('en'));
    assert.ok(codes.includes('az'));
    assert.ok(codes.includes('kk'));
    assert.ok(codes.includes('uz'));
    assert.ok(codes.includes('ky'));
    assert.ok(codes.includes('tk'));
  });

  it('has non-empty translation values for every key in every language', () => {
    const baseline = collectStringLeaves(getTranslations('tr'));
    assert.ok(baseline.length > 100);

    for (const opt of LANGUAGE_OPTIONS) {
      const pack = getTranslations(opt.code);
      const leaves = collectStringLeaves(pack);
      assert.equal(
        leaves.length,
        baseline.length,
        `Language ${opt.code} key count mismatch`
      );
      for (const [keyPath, text] of leaves) {
        assert.ok(
          text.trim().length > 0,
          `Empty translation at ${opt.code}:${keyPath}`
        );
      }
    }
  });

  it('resolves locale codes and helper formatters per language', () => {
    assert.equal(getLocaleCode('tr'), 'tr-TR');
    assert.equal(getLocaleCode('en'), 'en-US');
    assert.equal(getLocaleCode('az'), 'az-AZ');
    assert.equal(getLocaleCode('kk'), 'kk-KZ');
    assert.equal(getLocaleCode('uz'), 'uz-UZ');
    assert.equal(getLocaleCode('ky'), 'ky-KG');
    assert.equal(getLocaleCode('tk'), 'tk-TM');

    const en = getTranslations('en');
    assert.equal(translateOutageUtility('electricity', en), 'Electricity');
    assert.equal(translateOutageStatus('active', en), 'Active Outage');
    assert.equal(translateMagnitudeSeverity(5.2, en), 'Severe');

    const az = getTranslations('az');
    assert.equal(translateOutageUtility('water', az), 'Su');
    assert.equal(translateMagnitudeSeverity(4.1, az), 'Orta');
  });
});
