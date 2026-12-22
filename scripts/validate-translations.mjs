import fs from 'node:fs';
import path from 'node:path';
import i18n from '../src/i18n.ts';

function flattenKeys(obj, prefix = '') {
  const keys = {};
  for (const [k, v] of Object.entries(obj || {})) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(keys, flattenKeys(v, full));
    } else {
      keys[full] = v;
    }
  }
  return keys;
}

const en = flattenKeys(i18n.getResourceBundle('en', 'translation'));
const ar = flattenKeys(i18n.getResourceBundle('ar', 'translation'));
const de = flattenKeys(i18n.getResourceBundle('de', 'translation'));

const enKeys = Object.keys(en);
const missingAr = enKeys.filter((k) => !(k in ar) || ar[k] === '');
const missingDe = enKeys.filter((k) => !(k in de) || de[k] === '');

const report = {
  generatedAt: new Date().toISOString(),
  totalEnglishKeys: enKeys.length,
  arabic: {
    translatedKeys: enKeys.length - missingAr.length,
    missingKeys: missingAr,
    coveragePct: Math.round(((enKeys.length - missingAr.length) / enKeys.length) * 100),
  },
  german: {
    translatedKeys: enKeys.length - missingDe.length,
    missingKeys: missingDe,
    coveragePct: Math.round(((enKeys.length - missingDe.length) / enKeys.length) * 100),
  },
};

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/translation-coverage.json'), JSON.stringify(report, null, 2));
console.log('Translation coverage:', JSON.stringify({ total: report.totalEnglishKeys, ar: report.arabic.coveragePct + '%', de: report.german.coveragePct + '%' }));
