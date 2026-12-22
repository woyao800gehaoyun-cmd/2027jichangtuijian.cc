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
let checkedLinks = 0;

for (const file of files) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const hrefMatches = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)];

  for (const m of hrefMatches) {
    const rawHref = m[1];
    if (
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('javascript:')
    ) {
      continue;
    }

    checkedLinks++;
    const cleanPath = rawHref.split('#')[0].split('?')[0];
    if (!cleanPath.startsWith('/')) continue;

    let exists = false;
    if (cleanPath === '/') {
      exists = fs.existsSync(path.join(DIST_DIR, 'index.html'));
    } else if (cleanPath.endsWith('/')) {
      exists = fs.existsSync(path.join(DIST_DIR, cleanPath.slice(1), 'index.html'));
    } else {
      exists =
        fs.existsSync(path.join(DIST_DIR, cleanPath.slice(1))) ||
        fs.existsSync(path.join(DIST_DIR, cleanPath.slice(1), 'index.html'));
    }

    if (!exists) {
      errors.push(`${rel}: broken internal link -> "${rawHref}"`);
    }
  }
}

console.log(`[Internal Links Test] Checked ${checkedLinks} internal links across ${files.length} pages.`);

if (errors.length > 0) {
  console.error(`[Internal Links Test] FAILED with ${errors.length} broken link(s):`);
  for (const e of errors.slice(0, 40)) console.error('  - ' + e);
  process.exit(1);
}

console.log('[Internal Links Test] PASSED: Zero broken internal links found.');
