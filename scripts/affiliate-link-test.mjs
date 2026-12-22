import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const files = walkHtml(DIST_DIR);
const errors = [];
let affiliateLinkCount = 0;
let pendingNoticeCount = 0;

for (const file of files) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const affLinks = [...html.matchAll(/<a\b[^>]*data-affiliate-link="true"[^>]*>/gi)];
  for (const m of affLinks) {
    affiliateLinkCount++;
    const tag = m[0];
    if (!/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener[^"]*"/i.test(tag)) {
      errors.push(`${rel}: affiliate link missing required rel="nofollow sponsored noopener"`);
    }
  }

  const pendingMatches = html.match(/注册入口待核实/g);
  if (pendingMatches) pendingNoticeCount += pendingMatches.length;
}

console.log(`[Affiliate Link Test] Scanned ${files.length} HTML files.`);
console.log(`[Affiliate Link Test] Confirmed affiliate links: ${affiliateLinkCount} | Pending-verification notices: ${pendingNoticeCount}`);

if (errors.length > 0) {
  console.error('[Affiliate Link Test] FAILED:');
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}

console.log('[Affiliate Link Test] PASSED: Affiliate link governance and disclosure rules verified.');
