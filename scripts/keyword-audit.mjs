import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const KW_FILE = path.resolve('src/data/keywords.ts');

const source = fs.readFileSync(KW_FILE, 'utf8');
const entries = [...source.matchAll(/keyword:\s*'([^']+)'[\s\S]*?targetUrl:\s*'([^']+)'/g)].map(
  (m) => ({ keyword: m[1], targetUrl: m[2] })
);

if (entries.length === 0) {
  console.error('[Keyword Audit] No keywords parsed from src/data/keywords.ts');
  process.exit(1);
}

const errors = [];
const seenKeywords = new Set();
const urlCount = new Map();

for (const { keyword, targetUrl } of entries) {
  if (seenKeywords.has(keyword)) {
    errors.push(`Duplicate keyword entry: "${keyword}"`);
  }
  seenKeywords.add(keyword);

  if (!targetUrl.startsWith('/') || !targetUrl.endsWith('/')) {
    errors.push(`Keyword "${keyword}" targetUrl must start and end with "/": ${targetUrl}`);
  }

  const distPath =
    targetUrl === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, targetUrl.slice(1), 'index.html');

  if (!fs.existsSync(distPath)) {
    errors.push(`Keyword "${keyword}" points to missing built page: ${targetUrl} (${distPath})`);
  }

  urlCount.set(targetUrl, (urlCount.get(targetUrl) || 0) + 1);
}

const homeKeywords = urlCount.get('/') || 0;
if (homeKeywords > 5) {
  errors.push(`Too many keywords (${homeKeywords}) assigned to homepage "/". Avoid homepage stuffing.`);
}

console.log(`[Keyword Audit] Total keywords audited: ${entries.length}`);
console.log(`[Keyword Audit] Distinct target URLs: ${urlCount.size} | Homepage keywords: ${homeKeywords}`);

if (errors.length > 0) {
  console.error(`[Keyword Audit] FAILED with ${errors.length} error(s):`);
  for (const err of errors) console.error('  - ' + err);
  process.exit(1);
}

console.log('[Keyword Audit] PASSED: Every keyword maps cleanly to an existing built page.');
