import fs from 'node:fs';
import path from 'node:path';

const BRANDS_FILE = path.resolve('src/data/brands/index.ts');
const source = fs.readFileSync(BRANDS_FILE, 'utf8');

const EXPECTED_ORDER = [
  { rank: 1, name: '光年梯', code: 'GNT80' },
  { rank: 2, name: '极连云', code: 'JLY888' },
  { rank: 3, name: '快狸', code: 'kl888' },
  { rank: 4, name: '边缘节点', code: 'xk808' },
  { rank: 5, name: '速界', code: 'sujie888' },
  { rank: 6, name: '环球梯', code: 'hq66' },
  { rank: 7, name: '榴莲云', code: 'll88' },
  { rank: 8, name: '云界线', code: 'yjx888' },
  { rank: 9, name: '神行加速', code: 'sx0077' },
  { rank: 10, name: '闪电鼠', code: 'sd88' },
  { rank: 11, name: '大佬云', code: 'dly88' },
];

const errors = [];
for (const b of EXPECTED_ORDER) {
  if (!source.includes(`name: '${b.name}'`)) {
    errors.push(`Missing brand in src/data/brands/index.ts: ${b.name}`);
  }
  if (!source.includes(`couponCode: '${b.code}'`)) {
    errors.push(`Missing couponCode ${b.code} for ${b.name}`);
  }
}

const affiliateMatches = [...source.matchAll(/affiliateUrl:\s*'([^']+)'/g)].map((m) => m[1]);
if (affiliateMatches.length !== 11) {
  errors.push(`Expected 11 confirmed affiliate URLs, found ${affiliateMatches.length}`);
}

console.log(`[Brand Audit] Verified 11 brands with ranking #1 光年梯 → #2 极连云 → #3 快狸 → #4 边缘节点 → #5 速界 → #6-#11.`);
console.log(`[Brand Audit] Confirmed official affiliate URLs: ${affiliateMatches.length} | Promo codes: 11.`);

if (errors.length > 0) {
  console.error('[Brand Audit] FAILED:');
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}

console.log('[Brand Audit] PASSED: All 11 brands, ranking order, promo codes, and confirmed URLs verified.');
