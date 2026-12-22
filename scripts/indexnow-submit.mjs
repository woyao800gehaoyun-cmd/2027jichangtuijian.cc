/**
 * IndexNow 手动提交脚本（仅在正式发布并获得授权后运行）
 * 用法：node scripts/indexnow-submit.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = '2027jichangtuijian.cc';
const KEY = '2027abg9c4e7f1a8d3b5027jichangtuijian';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('dist/sitemap-0.xml not found. Run npm run build first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

console.log(`Prepared IndexNow payload for ${urls.length} URLs.`);
if (process.env.INDEXNOW_EXECUTE !== 'true') {
  console.log('Dry-run mode. Set INDEXNOW_EXECUTE=true to actually submit to api.indexnow.org.');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow response status: ${res.status}`);
