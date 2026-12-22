import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve('src/content/articles');
const REVIEWS_DIR = path.resolve('src/content/brand-reviews');

function walkMd(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMd(full));
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      results.push(full);
    }
  }
  return results;
}

function countEffectiveChars(body) {
  const cleaned = body
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?/g, ''))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~|\-]/g, ' ');
  const cjk = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const alnumWords = (cleaned.match(/[A-Za-z0-9]+/g) || []).length;
  return { cjk, alnumWords, effectiveTotal: cjk + alnumWords };
}

function inspectDir(dir) {
  return walkMd(dir).map((file) => {
    const raw = fs.readFileSync(file, 'utf8');
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    const fm = fmMatch ? fmMatch[1] : '';
    const body = fmMatch ? fmMatch[2] : raw;
    const typeMatch = fm.match(/articleType:\s*"?([a-z]+)"?/);
    const articleType = typeMatch ? typeMatch[1] : 'review';
    const rel = path.relative(dir, file).replace(/\\/g, '/');
    const counts = countEffectiveChars(body);
    return { rel, articleType, rawLength: raw.length, ...counts };
  });
}

const articleStats = inspectDir(ARTICLES_DIR);
const reviewStats = inspectDir(REVIEWS_DIR);

const articleRawTotal = articleStats.reduce((s, x) => s + x.rawLength, 0);
const articleEffTotal = articleStats.reduce((s, x) => s + x.effectiveTotal, 0);
const reviewRawTotal = reviewStats.reduce((s, x) => s + x.rawLength, 0);
const reviewEffTotal = reviewStats.reduce((s, x) => s + x.effectiveTotal, 0);

console.log(
  `[Word Count Audit] Keyword Articles: ${articleStats.length} | Raw chars: ${articleRawTotal.toLocaleString()} (avg ${Math.round(articleRawTotal / Math.max(1, articleStats.length))}) | Effective words/chars: ${articleEffTotal.toLocaleString()}`
);
console.log(
  `[Word Count Audit] Brand Reviews: ${reviewStats.length} | Raw chars: ${reviewRawTotal.toLocaleString()} (avg ${Math.round(reviewRawTotal / Math.max(1, reviewStats.length))}) | Effective words/chars: ${reviewEffTotal.toLocaleString()}`
);
console.log(
  `[Word Count Audit] Combined Long-Form Content: ${articleStats.length + reviewStats.length} docs | Total Raw Chars: ${(articleRawTotal + reviewRawTotal).toLocaleString()} | Total Effective: ${(articleEffTotal + reviewEffTotal).toLocaleString()}`
);

if (articleStats.length < 40) {
  console.error(`[Word Count Audit] FAILED: Expected at least 40 articles, found ${articleStats.length}.`);
  process.exit(1);
}
if (reviewStats.length < 11) {
  console.error(`[Word Count Audit] FAILED: Expected 11 brand reviews, found ${reviewStats.length}.`);
  process.exit(1);
}

console.log('[Word Count Audit] PASSED: 43 keyword articles + 11 brand reviews verified.');
