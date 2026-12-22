import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://2027jichangtuijian.cc';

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

if (!fs.existsSync(DIST_DIR)) {
  console.error('[SEO Audit] dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR);
const titles = new Map();
const descriptions = new Map();
const h1s = new Map();
const errors = [];

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    errors.push(`${rel}: missing <title>`);
  } else if (titles.has(title)) {
    errors.push(`${rel}: duplicate <title> "${title}" (also on ${titles.get(title)})`);
  } else {
    titles.set(title, rel);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) {
    errors.push(`${rel}: missing meta description`);
  } else if (descriptions.has(desc)) {
    errors.push(`${rel}: duplicate meta description (also on ${descriptions.get(desc)})`);
  } else {
    descriptions.set(desc, rel);
  }

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  } else {
    const h1Text = h1Matches[0][1].replace(/<[^>]+>/g, '').trim();
    if (!h1Text) {
      errors.push(`${rel}: empty <h1>`);
    } else if (h1s.has(h1Text)) {
      errors.push(`${rel}: duplicate <h1> "${h1Text}" (also on ${h1s.get(h1Text)})`);
    } else {
      h1s.set(h1Text, rel);
    }
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || !canonMatch[1].startsWith(SITE_ORIGIN)) {
    errors.push(`${rel}: invalid or missing canonical URL`);
  }

  if (!html.includes('property="og:title"') || !html.includes('property="og:description"')) {
    errors.push(`${rel}: missing Open Graph tags`);
  }

  const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (jsonLdMatches.length === 0) {
    errors.push(`${rel}: missing JSON-LD structured data`);
  } else {
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        errors.push(`${rel}: invalid JSON-LD JSON (${e.message})`);
      }
    }
  }
}

for (const requiredFile of [
  'robots.txt',
  'sitemap-index.xml',
  'rss.xml',
  '2027abg9c4e7f1a8d3b5027jichangtuijian.txt',
  'pagefind/pagefind.js',
]) {
  if (!fs.existsSync(path.join(DIST_DIR, requiredFile))) {
    errors.push(`Missing required build artifact: dist/${requiredFile}`);
  }
}

console.log(`[SEO Audit] Checked ${htmlFiles.length} HTML pages.`);
console.log(`[SEO Audit] Unique Titles: ${titles.size} | Unique Descriptions: ${descriptions.size} | Unique H1s: ${h1s.size}`);

if (errors.length > 0) {
  console.error(`[SEO Audit] FAILED with ${errors.length} error(s):`);
  for (const err of errors) console.error('  - ' + err);
  process.exit(1);
}

console.log('[SEO Audit] PASSED: All SEO, canonical, OG, JSON-LD, sitemap, robots, RSS, IndexNow & Pagefind checks succeeded.');
